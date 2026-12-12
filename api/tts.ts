/**
 * Função serverless da Vercel: narração neural com Google Cloud Text-to-Speech.
 *
 * A chave fica só no servidor, na variável de ambiente GOOGLE_TTS_API_KEY.
 * O aplicativo manda um trecho de texto por vez e recebe o áudio em MP3.
 *
 * Proteções de custo:
 * - só aceita as vozes pt-BR da lista abaixo;
 * - limite de caracteres por pedido;
 * - trava mensal de caracteres por família de voz, perto da franquia
 *   gratuita (Neural2: 1 milhão/mês; WaveNet: 4 milhões/mês). O contador
 *   vive na memória da instância e zera quando ela reinicia, então ele é
 *   uma trava extra. A trava principal fica no aplicativo, que conta os
 *   caracteres pedidos no mês e volta para a voz do aparelho ao atingir o
 *   limite. O alerta de orçamento no Google Cloud é a terceira camada.
 *
 * Qualquer erro volta em JSON com um código claro, para o aplicativo cair
 * para a voz do aparelho sem quebrar a narração.
 */

const VOZES_PERMITIDAS = new Set([
  'pt-BR-Neural2-A',
  'pt-BR-Neural2-B',
  'pt-BR-Neural2-C',
  'pt-BR-Wavenet-A',
  'pt-BR-Wavenet-B',
  'pt-BR-Wavenet-C',
  'pt-BR-Wavenet-D',
]);

const VOZ_PADRAO = 'pt-BR-Neural2-B';
const MAX_CARACTERES_POR_PEDIDO = 2000;

// Tetos mensais com folga abaixo da franquia gratuita de cada família.
const TETO_MENSAL: Record<string, number> = {
  Neural2: 900_000,
  Wavenet: 3_600_000,
};

interface ContadorMensal {
  mes: string;
  caracteres: Record<string, number>;
}

const contador: ContadorMensal = { mes: '', caracteres: {} };

function familiaDaVoz(voz: string): string {
  return voz.includes('Neural2') ? 'Neural2' : 'Wavenet';
}

/** Registra o uso do mês e diz se o pedido ainda cabe no teto. */
function cabeNoTetoMensal(voz: string, caracteres: number): boolean {
  const mesAtual = new Date().toISOString().slice(0, 7);
  if (contador.mes !== mesAtual) {
    contador.mes = mesAtual;
    contador.caracteres = {};
  }
  const familia = familiaDaVoz(voz);
  const usados = contador.caracteres[familia] ?? 0;
  if (usados + caracteres > TETO_MENSAL[familia]) return false;
  contador.caracteres[familia] = usados + caracteres;
  return true;
}

interface PedidoTts {
  method?: string;
  url?: string;
  body?: unknown;
}

interface RespostaTts {
  status: (codigo: number) => RespostaTts;
  setHeader: (nome: string, valor: string) => void;
  json: (corpo: unknown) => void;
  send: (corpo: Buffer) => void;
}

function erro(res: RespostaTts, codigo: number, tipo: string, mensagem: string): void {
  res.status(codigo).json({ error: mensagem, code: tipo });
}

export default async function handler(req: PedidoTts, res: RespostaTts): Promise<void> {
  const chave = process.env.GOOGLE_TTS_API_KEY;

  // Verificação simples de saúde, sem gastar franquia: GET /api/tts?ping=1
  if (req.method === 'GET') {
    res.status(200).json({ ok: true, configured: Boolean(chave) });
    return;
  }
  if (req.method !== 'POST') {
    erro(res, 405, 'method_not_allowed', 'Use POST para pedir o áudio.');
    return;
  }
  if (!chave) {
    erro(res, 503, 'not_configured', 'Narração neural não configurada no servidor.');
    return;
  }

  const corpo = (typeof req.body === 'string' ? safeJson(req.body) : req.body) as
    | { text?: unknown; voice?: unknown; speakingRate?: unknown }
    | null;
  const texto = typeof corpo?.text === 'string' ? corpo.text.trim() : '';
  if (!texto) {
    erro(res, 400, 'empty_text', 'Texto vazio.');
    return;
  }
  if (texto.length > MAX_CARACTERES_POR_PEDIDO) {
    erro(res, 413, 'text_too_long', 'Trecho longo demais para um pedido só.');
    return;
  }

  const vozPedida = typeof corpo?.voice === 'string' ? corpo.voice : VOZ_PADRAO;
  const voz = VOZES_PERMITIDAS.has(vozPedida) ? vozPedida : VOZ_PADRAO;
  const velocidadeBruta = typeof corpo?.speakingRate === 'number' ? corpo.speakingRate : 0.92;
  const velocidade = Math.min(1.25, Math.max(0.7, velocidadeBruta));

  if (!cabeNoTetoMensal(voz, texto.length)) {
    erro(res, 429, 'monthly_cap', 'Limite mensal da narração neural atingido.');
    return;
  }

  let respostaGoogle: Response;
  try {
    respostaGoogle = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(chave)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { text: texto },
          voice: { languageCode: 'pt-BR', name: voz },
          audioConfig: { audioEncoding: 'MP3', speakingRate: velocidade },
        }),
      },
    );
  } catch {
    erro(res, 502, 'google_unreachable', 'Não foi possível falar com o serviço de voz.');
    return;
  }

  if (!respostaGoogle.ok) {
    erro(res, 502, 'google_error', 'O serviço de voz recusou o pedido.');
    return;
  }

  const dados = (await respostaGoogle.json().catch(() => null)) as
    | { audioContent?: string }
    | null;
  if (!dados?.audioContent) {
    erro(res, 502, 'empty_audio', 'O serviço de voz não devolveu áudio.');
    return;
  }

  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'private, max-age=86400');
  res.status(200).send(Buffer.from(dados.audioContent, 'base64'));
}

function safeJson(texto: string): unknown {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
