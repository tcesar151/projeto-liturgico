import React, { useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';

/**
 * Página temporária para o Tiago escolher a voz da narração neural.
 * Acesso: /?amostras-voz=1
 * Depois da escolha, este arquivo e a rota no App.tsx podem ser removidos,
 * e a voz escolhida entra em VOZ_NEURAL_PADRAO (src/lib/speech.ts).
 */

const TRECHO_ORACAO =
  'Ó Deus, que nos chamaste das trevas para a tua maravilhosa luz, ' +
  'concede-nos graça para te louvarmos com lábios puros e coração sincero, ' +
  'por Jesus Cristo, nosso Senhor. Amém.';

const TRECHO_LEITURA =
  'O Senhor é o meu pastor, nada me faltará. ' +
  'Ele me faz repousar em pastos verdejantes. ' +
  'Leva-me para junto das águas de descanso. ' +
  'Refrigera-me a alma. Guia-me pelas veredas da justiça, por amor do seu nome.';

interface VozCandidata {
  id: string;
  rotulo: string;
  detalhe: string;
}

const VOZES: VozCandidata[] = [
  { id: 'pt-BR-Chirp3-HD-Charon', rotulo: 'Chirp3-HD Charon, masculina', detalhe: 'Família mais nova e mais natural, com vozes bem diferentes. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Chirp3-HD-Orus', rotulo: 'Chirp3-HD Orus, masculina', detalhe: 'Família mais nova e mais natural, com vozes bem diferentes. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Chirp3-HD-Achernar', rotulo: 'Chirp3-HD Achernar, feminina', detalhe: 'Família mais nova e mais natural, com vozes bem diferentes. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Chirp3-HD-Aoede', rotulo: 'Chirp3-HD Aoede, feminina', detalhe: 'Família mais nova e mais natural, com vozes bem diferentes. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Neural2-B', rotulo: 'Neural2 B, masculina', detalhe: 'Família mais natural. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Neural2-A', rotulo: 'Neural2 A, feminina', detalhe: 'Família mais natural. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Neural2-C', rotulo: 'Neural2 C, feminina', detalhe: 'Família mais natural. Franquia gratuita de 1 milhão de caracteres por mês.' },
  { id: 'pt-BR-Wavenet-B', rotulo: 'WaveNet B, masculina', detalhe: 'Franquia gratuita maior, de 4 milhões de caracteres por mês.' },
  { id: 'pt-BR-Wavenet-A', rotulo: 'WaveNet A, feminina', detalhe: 'Franquia gratuita maior, de 4 milhões de caracteres por mês.' },
  { id: 'pt-BR-Wavenet-D', rotulo: 'WaveNet D, masculina', detalhe: 'Franquia gratuita maior, de 4 milhões de caracteres por mês.' },
];

export const VoiceSamples: React.FC = () => {
  const [tocando, setTocando] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [ultimaVozGerada, setUltimaVozGerada] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const parar = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setTocando(null);
  };

  const ouvir = async (voz: VozCandidata, trecho: string, tipo: string) => {
    parar();
    setErro(null);
    const marca = `${voz.id}-${tipo}`;
    setTocando(marca);
    try {
      const resposta = await fetch('/api/tts', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trecho, voice: voz.id, speakingRate: 0.92 }),
      });
      if (!resposta.ok) throw new Error('falha');
      // O servidor confirma no cabeçalho qual voz gerou este áudio.
      setUltimaVozGerada(resposta.headers.get('x-voice') || voz.id);
      const audio = await resposta.blob();
      const url = URL.createObjectURL(audio);
      const elemento = new Audio(url);
      audioRef.current = elemento;
      elemento.onended = () => {
        URL.revokeObjectURL(url);
        setTocando(null);
      };
      await elemento.play();
    } catch {
      setTocando(null);
      setErro('Não foi possível gerar a amostra agora. Tente de novo em instantes.');
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-stone-800 dark:text-stone-100">
      <h1 className="text-2xl font-bold">Amostras de voz da narração</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
        Ouça o mesmo trecho de oração e de leitura bíblica em cada voz, um pouco
        abaixo da velocidade normal, como ficaria no ofício. Depois me diga qual
        voz você prefere, pelo nome dela. Esta página é temporária e sai depois
        da escolha. As vozes Neural2 e WaveNet de mesma letra têm o mesmo
        timbre de base, por isso soam parecidas entre si. As Chirp3-HD, no
        começo da lista, são vozes bem diferentes.
      </p>
      {ultimaVozGerada && (
        <p className="mt-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
          Último áudio gerado pelo servidor na voz: {ultimaVozGerada}
        </p>
      )}
      <div className="mt-4 space-y-2 rounded-2xl border border-stone-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-slate-900/50">
        <p><strong>Oração:</strong> {TRECHO_ORACAO}</p>
        <p><strong>Leitura:</strong> {TRECHO_LEITURA}</p>
      </div>
      {erro && <p className="mt-4 text-sm font-bold text-red-700 dark:text-red-400">{erro}</p>}
      <div className="mt-6 space-y-3">
        {VOZES.map((voz) => (
          <section
            key={voz.id}
            className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/50"
          >
            <h2 className="flex items-center gap-2 font-bold">
              <Volume2 className="h-4 w-4" /> {voz.rotulo}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{voz.detalhe}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void ouvir(voz, TRECHO_ORACAO, 'oracao')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 px-3.5 text-sm font-bold dark:border-slate-600"
              >
                <Play className="h-4 w-4" />
                {tocando === `${voz.id}-oracao` ? 'Gerando e tocando…' : 'Ouvir oração'}
              </button>
              <button
                type="button"
                onClick={() => void ouvir(voz, TRECHO_LEITURA, 'leitura')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 px-3.5 text-sm font-bold dark:border-slate-600"
              >
                <Play className="h-4 w-4" />
                {tocando === `${voz.id}-leitura` ? 'Gerando e tocando…' : 'Ouvir leitura'}
              </button>
              {tocando?.startsWith(voz.id) && (
                <button
                  type="button"
                  onClick={parar}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 px-3.5 text-sm font-bold dark:border-slate-600"
                >
                  <Square className="h-4 w-4" /> Parar
                </button>
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};
