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
 *   gratuita (Chirp3-HD e Neural2: 1 milhão/mês; WaveNet: 4 milhões/mês).
 *   O contador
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
  // Chirp3-HD: família da voz padrão (Orus). Franquia gratuita de
  // 1 milhão de caracteres por mês.
  'pt-BR-Chirp3-HD-Charon',
  'pt-BR-Chirp3-HD-Achernar',
  'pt-BR-Chirp3-HD-Aoede',
  'pt-BR-Chirp3-HD-Orus',
]);

// Voz escolhida pelo Tiago ouvindo as amostras em 2026-12-12.
const VOZ_PADRAO = 'pt-BR-Chirp3-HD-Orus';
const MAX_CARACTERES_POR_PEDIDO = 2000;

// Tetos mensais com folga abaixo da franquia gratuita de cada família.
const TETO_MENSAL = {
  Neural2: 900_000,
  Wavenet: 3_600_000,
  'Chirp3-HD': 900_000,
};

const contador = { mes: '', caracteres: {} };

function familiaDaVoz(voz) {
  if (voz.includes('Chirp3-HD')) return 'Chirp3-HD';
  return voz.includes('Neural2') ? 'Neural2' : 'Wavenet';
}

/** Registra o uso do mês e diz se o pedido ainda cabe no teto. */
function cabeNoTetoMensal(voz, caracteres) {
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

/**
 * Rede de segurança: mesmo que algum texto chegue aqui com link,
 * endereço, e-mail, chave Pix ou rótulo de navegação ("ouvir",
 * "clique aqui"), nada disso é enviado para ser falado. A limpeza
 * principal acontece no aplicativo, antes de dividir em trechos.
 */
function limparTextoNarravel(textoBruto) {
  const rotulos = new Set([
    'ouvir', 'assistir', 'abrir', 'acessar', 'clique aqui', 'clica aqui',
    'ver video', 'ouvir hino', 'ouvir o hino', 'assistir ao video',
    'abrir link', 'acessar link', 'link', 'youtube', 'spotify',
  ]);
  const normalizar = (t) =>
    t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const semEnderecos = (t) =>
    t
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/\bwww\.\S+/gi, ' ')
      .replace(/\b[^\s@]+@[^\s@]+\.[^\s@]+\b/g, ' ')
      .replace(/\b(?:[a-z0-9-]+\.)+(?:com\.br|com|br|net|org|io|app|me|be|ee|co|gl|dev|site|online)(?:\/\S*)?/gi, ' ')
      .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, ' ')
      .replace(/\b(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{24,}\b/g, ' ')
      .replace(/\b\S+\.(?:pdf|mp3|mp4|png|jpe?g|webp|docx?|xlsx?|zip)\b/gi, ' ');

  let texto = textoBruto.replace(/\r\n?/g, '\n');
  texto = texto.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  texto = texto.replace(/\[([^\]]+)\]\([^)]*\)/g, (_todo, rotulo) =>
    rotulos.has(normalizar(rotulo)) ? ' ' : rotulo,
  );
  texto = texto.replace(/[\[(][^\])]*(?:https?:\/\/|www\.|@)[^\])]*[\])]/gi, ' ');
  // Rubricas entre colchetes são instrução de leitura, nunca fala:
  // somem inteiras, igual à limpeza do aplicativo.
  texto = texto.replace(/\[\*?[^\]]*\]/g, ' ');

  const linhas = texto
    .split('\n')
    .map((original) => ({
      original,
      limpa: semEnderecos(original).trim()
        .replace(/[\s\-–—:·|]+(?:ouvir|assistir|clique aqui|abrir link|acessar)\.?$/i, '')
        .trim(),
    }))
    .filter(({ original, limpa }) => {
      if (!limpa) return false;
      if (rotulos.has(normalizar(limpa))) return false;
      const semEndereco = semEnderecos(original).trim();
      if (
        semEndereco !== original.trim() &&
        /^(?:pix|chave pix|contato|e-?mail|site|link|instagram|youtube|apoie[^:]*|adquira[^:]*|compre[^:]*)\s*:\s*(?:ou|e)?$/i.test(semEndereco)
      ) {
        return false;
      }
      return true;
    })
    .map(({ limpa }) => limpa);

  return semEnderecos(linhas.join(' '))
    .replace(/[*_#`>|▶]/g, ' ')
    .replace(/[^\p{L}\p{N}\s.,;:!?()'"\u2013\u2014-]/gu, ' ')
    .replace(/\(\s*\)/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([.!?])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function erro(res, codigo, tipo, mensagem) {
  res.status(codigo).json({ error: mensagem, code: tipo });
}

export default async function handler(req, res) {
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

  const corpo = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const texto = typeof corpo?.text === 'string' ? limparTextoNarravel(corpo.text) : '';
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

  let respostaGoogle;
  // Uma nova tentativa em falha passageira: trechos longos podem
  // demorar na primeira chamada.
  for (let tentativa = 0; tentativa < 2; tentativa++) {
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
    if (respostaGoogle.ok) break;
    if (respostaGoogle.status < 500) break;
  } catch {
    respostaGoogle = null;
  }
  }

  if (!respostaGoogle) {
    erro(res, 502, 'google_unreachable', 'Não foi possível falar com o serviço de voz.');
    return;
  }
  if (!respostaGoogle.ok) {
    erro(res, 502, 'google_error', 'O serviço de voz recusou o pedido.');
    return;
  }

  const dados = await respostaGoogle.json().catch(() => null);
  if (!dados?.audioContent) {
    erro(res, 502, 'empty_audio', 'O serviço de voz não devolveu áudio.');
    return;
  }

  res.setHeader('Content-Type', 'audio/mpeg');
  // Sem cache HTTP, de propósito (renovação PR3 avaliou e manteve):
  // o pedido é POST, que navegador e CDN não reaproveitam, e quem
  // guarda o áudio é o aplicativo, com voz e velocidade na chave do
  // cache do aparelho. Um Cache-Control público aqui só criaria risco
  // de uma camada intermediária reaproveitar o áudio de uma voz para
  // outra, sem ganho. O cabeçalho X-Voice confirma a voz do áudio.
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Voice', voz);
  res.status(200).send(Buffer.from(dados.audioContent, 'base64'));
}

function safeJson(texto) {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
