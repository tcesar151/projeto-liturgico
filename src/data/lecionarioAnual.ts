// Lecionário Reformado Anual, fase 1: dados do ano-modelo (52 semanas, 364 dias).
// Fonte: tabela aprovada pelo Tiago (etapas 2 e 3 do plano anual). Só referências:
// nenhum texto confessional novo; o trecho de cada dia aponta para a Harmonia
// pelo sectionId quando já existe, ou fica com sectionId null para a fase 2.
export interface PorcaoLeitura { referencia: string; versiculos: number }
export interface DiaLecionarioAnual {
  dia: number; semana: number; diaSemana: string; desdobramento: string;
  manha: PorcaoLeitura[]; noite: PorcaoLeitura[]; totalVersiculos: number;
  eixo: string; trechoConfessional: { referencia: string; sectionId: string | null };
}
export interface SemanaLecionarioAnual {
  semana: number; estacao: string; temaDoutrinario: string; ancora: string | null;
}

export const SEMANAS_LECIONARIO_ANUAL: SemanaLecionarioAnual[] = [
 {
  "semana": 1,
  "estacao": "Advento",
  "temaDoutrinario": "Fim principal do homem: conhecer e glorificar a Deus (Genebra 1-2)",
  "ancora": null
 },
 {
  "semana": 2,
  "estacao": "Advento",
  "temaDoutrinario": "Cristo Mediador, Profeta, Sacerdote e Rei (Westminster 8)",
  "ancora": null
 },
 {
  "semana": 3,
  "estacao": "Advento",
  "temaDoutrinario": "Eleição graciosa e o Redentor dos eleitos (Breve Catecismo 21)",
  "ancora": null
 },
 {
  "semana": 4,
  "estacao": "Advento",
  "temaDoutrinario": "Fé que recebe a promessa e juízo que vem (Breve Catecismo 86; Westminster 33)",
  "ancora": null
 },
 {
  "semana": 5,
  "estacao": "Natal",
  "temaDoutrinario": "Encarnação necessária: tomou a nossa carne (Genebra 50)",
  "ancora": null
 },
 {
  "semana": 6,
  "estacao": "Natal",
  "temaDoutrinario": "Concebido pelo Espírito, nascido da virgem Maria (Heidelberg 35)",
  "ancora": null
 },
 {
  "semana": 7,
  "estacao": "Epifania",
  "temaDoutrinario": "O Salvador prometido e manifestado (Belga 17)",
  "ancora": null
 },
 {
  "semana": 8,
  "estacao": "Epifania",
  "temaDoutrinario": "Batismo de Cristo e o nosso batismo (Heidelberg 71) — Semana Mundial de Oração",
  "ancora": "Semana Mundial de Oração"
 },
 {
  "semana": 9,
  "estacao": "Epifania",
  "temaDoutrinario": "Justificação pela fé (Belga 22)",
  "ancora": null
 },
 {
  "semana": 10,
  "estacao": "Epifania",
  "temaDoutrinario": "Providência de Deus (Belga 13)",
  "ancora": null
 },
 {
  "semana": 11,
  "estacao": "Epifania",
  "temaDoutrinario": "Vocação eficaz e boas obras (Westminster 10 e 16)",
  "ancora": null
 },
 {
  "semana": 12,
  "estacao": "Epifania",
  "temaDoutrinario": "Cristo verdadeiro Deus e homem, glória e intercessão (Heidelberg 49)",
  "ancora": null
 },
 {
  "semana": 13,
  "estacao": "Quaresma",
  "temaDoutrinario": "Pecado, queda e sua gravidade (Westminster 6)",
  "ancora": null
 },
 {
  "semana": 14,
  "estacao": "Quaresma",
  "temaDoutrinario": "Verdadeira fé (Heidelberg 21)",
  "ancora": null
 },
 {
  "semana": 15,
  "estacao": "Quaresma",
  "temaDoutrinario": "Justificação (Breve Catecismo 33)",
  "ancora": null
 },
 {
  "semana": 16,
  "estacao": "Quaresma",
  "temaDoutrinario": "Santificação (2ª Helvética 9)",
  "ancora": null
 },
 {
  "semana": 17,
  "estacao": "Quaresma",
  "temaDoutrinario": "Aliança de Deus com o seu povo (Escocesa e Belga)",
  "ancora": null
 },
 {
  "semana": 18,
  "estacao": "Quaresma",
  "temaDoutrinario": "Encarnação como fundamento da obediência de Cristo (Heidelberg 35)",
  "ancora": null
 },
 {
  "semana": 19,
  "estacao": "Semana Santa",
  "temaDoutrinario": "Satisfação de Cristo na cruz, único Advogado (Belga 26; Heidelberg 39)",
  "ancora": null
 },
 {
  "semana": 20,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Proveito da ressurreição de Cristo (Heidelberg 45)",
  "ancora": null
 },
 {
  "semana": 21,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Justificação (Catecismo Maior 70)",
  "ancora": null
 },
 {
  "semana": 22,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Fé salvadora e santificação (Westminster 14; Breve Catecismo 35)",
  "ancora": null
 },
 {
  "semana": 23,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Igreja como povo de Deus (Westminster 25; Belga 27)",
  "ancora": null
 },
 {
  "semana": 24,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Intercessão de Cristo exaltado (Catecismo Maior 55)",
  "ancora": null
 },
 {
  "semana": 25,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Sacramento como selo da promessa (Heidelberg 75)",
  "ancora": null
 },
 {
  "semana": 26,
  "estacao": "Tempo Pascal",
  "temaDoutrinario": "Ascensão e vida nova em Cristo (Heidelberg 49-51)",
  "ancora": null
 },
 {
  "semana": 27,
  "estacao": "Pentecostes",
  "temaDoutrinario": "Pentecostes: fé como obra do Espírito, igreja para o testemunho (Escocesa 12; Westminster 25)",
  "ancora": null
 },
 {
  "semana": 28,
  "estacao": "Trindade",
  "temaDoutrinario": "Trindade: Deus e a Santíssima Trindade (Breve Catecismo 6)",
  "ancora": null
 },
 {
  "semana": 29,
  "estacao": "Tempo Comum — Reino e Palavra",
  "temaDoutrinario": "Escritura e revelação (Westminster 1; Belga 3)",
  "ancora": null
 },
 {
  "semana": 30,
  "estacao": "Tempo Comum — Reino e Palavra",
  "temaDoutrinario": "Eleição e vocação eficaz (Westminster 3 e 10)",
  "ancora": null
 },
 {
  "semana": 31,
  "estacao": "Tempo Comum — Reino e Palavra",
  "temaDoutrinario": "Aliança e providência (Westminster 7; Breve Catecismo 11)",
  "ancora": null
 },
 {
  "semana": 32,
  "estacao": "Tempo Comum — Reino e Palavra",
  "temaDoutrinario": "Fé verdadeira, arrependimento e justificação (Heidelberg 21 e 60)",
  "ancora": null
 },
 {
  "semana": 33,
  "estacao": "Tempo Comum — Culto e igreja restaurada",
  "temaDoutrinario": "Regeneração e santificação (Westminster 13)",
  "ancora": null
 },
 {
  "semana": 34,
  "estacao": "Tempo Comum — Culto e igreja restaurada",
  "temaDoutrinario": "Lei, deveres e oração (Catecismo Maior 144 e 195)",
  "ancora": null
 },
 {
  "semana": 35,
  "estacao": "Tempo Comum — Culto e igreja restaurada",
  "temaDoutrinario": "Igreja e encarnação (Belga 28; Heidelberg 35)",
  "ancora": null
 },
 {
  "semana": 36,
  "estacao": "Tempo Comum — Culto e igreja restaurada",
  "temaDoutrinario": "Últimas coisas: juízo, ressurreição e vida eterna (Westminster 32-33; Belga 37)",
  "ancora": null
 },
 {
  "semana": 37,
  "estacao": "Tempo Comum — Sofrimento e promessa",
  "temaDoutrinario": "Escritura e revelação (Westminster 1; Belga 3)",
  "ancora": null
 },
 {
  "semana": 38,
  "estacao": "Tempo Comum — Sofrimento e promessa",
  "temaDoutrinario": "Eleição e vocação eficaz (Westminster 3 e 10)",
  "ancora": null
 },
 {
  "semana": 39,
  "estacao": "Tempo Comum — Sofrimento e promessa",
  "temaDoutrinario": "Aliança e providência (Westminster 7; Breve Catecismo 11)",
  "ancora": null
 },
 {
  "semana": 40,
  "estacao": "Tempo Comum — Sofrimento e promessa",
  "temaDoutrinario": "Fé verdadeira, arrependimento e justificação (Heidelberg 21 e 60)",
  "ancora": null
 },
 {
  "semana": 41,
  "estacao": "Tempo Comum — Exílio e nova aliança",
  "temaDoutrinario": "Regeneração e santificação (Westminster 13)",
  "ancora": null
 },
 {
  "semana": 42,
  "estacao": "Tempo Comum — Exílio e nova aliança",
  "temaDoutrinario": "Lei, deveres e oração (Catecismo Maior 144 e 195)",
  "ancora": null
 },
 {
  "semana": 43,
  "estacao": "Tempo Comum — Exílio e nova aliança",
  "temaDoutrinario": "Igreja e encarnação (Belga 28; Heidelberg 35)",
  "ancora": null
 },
 {
  "semana": 44,
  "estacao": "Tempo Comum — Exílio e nova aliança",
  "temaDoutrinario": "Últimas coisas: juízo, ressurreição e vida eterna (Westminster 32-33; Belga 37)",
  "ancora": null
 },
 {
  "semana": 45,
  "estacao": "Tempo Comum — Reforma e glória de Deus",
  "temaDoutrinario": "Reforma 1: salvação pela fé (Sola Fide)",
  "ancora": null
 },
 {
  "semana": 46,
  "estacao": "Tempo Comum — Reforma e glória de Deus",
  "temaDoutrinario": "Reforma 2: revelação de Deus e Santas Escrituras (Sola Scriptura)",
  "ancora": null
 },
 {
  "semana": 47,
  "estacao": "Tempo Comum — Reforma e glória de Deus",
  "temaDoutrinario": "Reforma 3: Cristo Senhor, Salvador e Mediador (Solo Christus)",
  "ancora": null
 },
 {
  "semana": 48,
  "estacao": "Tempo Comum — Reforma e glória de Deus",
  "temaDoutrinario": "Reforma 4: glória a Deus e seus atributos (Soli Deo Gloria)",
  "ancora": null
 },
 {
  "semana": 49,
  "estacao": "Tempo Comum — Reforma e glória de Deus",
  "temaDoutrinario": "Reforma 5: graça imerecida de Deus (Sola Gratia), semana da Reforma Protestante",
  "ancora": "Reforma Protestante"
 },
 {
  "semana": 50,
  "estacao": "Tempo Comum — Igreja perseguida e Cristo Rei",
  "temaDoutrinario": "Igreja perseguida: perseverança e testemunho sob provação, Dia da Igreja Perseguida",
  "ancora": "Dia da Igreja Perseguida"
 },
 {
  "semana": 51,
  "estacao": "Tempo Comum — Igreja perseguida e Cristo Rei",
  "temaDoutrinario": "Cristo Rei: reino, juízo e esperança",
  "ancora": null
 },
 {
  "semana": 52,
  "estacao": "Tempo Comum — Igreja perseguida e Cristo Rei",
  "temaDoutrinario": "Últimas coisas: ressurreição, juízo e nova criação, véspera do Advento",
  "ancora": null
 }
];

export const DIAS_LECIONARIO_ANUAL: DiaLecionarioAnual[] = [
 {
  "dia": 1,
  "semana": 1,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 24",
    "versiculos": 10
   },
   {
    "referencia": "Is 1",
    "versiculos": 31
   },
   {
    "referencia": "Lc 1:1-10",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 1",
    "versiculos": 10
   },
   {
    "referencia": "Pv 1:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 84",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 80,
  "eixo": "Deus chama um povo rebelde a voltar para ele, e a igreja eleita responde com fé, obra e esperança.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 8",
   "sectionId": "escocesa-s8"
  }
 },
 {
  "dia": 2,
  "semana": 1,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 2",
    "versiculos": 12
   },
   {
    "referencia": "Is 2; 3:1-10",
    "versiculos": 32
   },
   {
    "referencia": "Lc 1:11-25",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 2:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 1:8-19",
    "versiculos": 12
   },
   {
    "referencia": "Sl 67",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 90,
  "eixo": "A palavra que julga as nações aponta para o monte do Senhor, e o evangelho recebido com afeto forma quem espera.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 12",
   "sectionId": "galicana-s12"
  }
 },
 {
  "dia": 3,
  "semana": 1,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 19",
    "versiculos": 14
   },
   {
    "referencia": "Is 3:11-26; 4; 5:1-12",
    "versiculos": 34
   },
   {
    "referencia": "Lc 1:26-38",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 2:13-20",
    "versiculos": 8
   },
   {
    "referencia": "Ec 3:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Sl 121",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 85,
  "eixo": "O orgulho humano é abatido e a vinha estéril é exposta, para que a palavra recebida produza frutos.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça I",
   "sectionId": "dort-s1"
  }
 },
 {
  "dia": 4,
  "semana": 1,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 25",
    "versiculos": 22
   },
   {
    "referencia": "Is 5:13-30; 6",
    "versiculos": 31
   },
   {
    "referencia": "Lc 1:39-45",
    "versiculos": 7
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 3",
    "versiculos": 13
   },
   {
    "referencia": "Pv 2:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Sl 130",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 92,
  "eixo": "O Santo chama Isaías com brasas do altar, e a fé que aguarda o Senhor se firma no amor.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 12",
   "sectionId": "heidelberg-s12"
  }
 },
 {
  "dia": 5,
  "semana": 1,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 42",
    "versiculos": 11
   },
   {
    "referencia": "Is 7; 8:1-10",
    "versiculos": 35
   },
   {
    "referencia": "Lc 1:46-56",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 4:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 3:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Sl 43",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 86,
  "eixo": "O sinal do Emanuel sustenta o povo no medo, e a santidade prepara para a vinda do Senhor.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 16",
   "sectionId": "belga-s16"
  }
 },
 {
  "dia": 6,
  "semana": 1,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 46",
    "versiculos": 11
   },
   {
    "referencia": "Is 8:11-22; 9",
    "versiculos": 33
   },
   {
    "referencia": "Lc 1:57-66",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 4:13-18; 5:1-11",
    "versiculos": 17
   },
   {
    "referencia": "Ec 12:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 62",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 90,
  "eixo": "A luz nasce para o povo em trevas, e os que dormem são chamados a vigiar para o dia.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo III",
   "sectionId": "westminster-cfw-s3"
  }
 },
 {
  "dia": 7,
  "semana": 1,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 1",
    "versiculos": 6
   },
   {
    "referencia": "Is 10",
    "versiculos": 34
   },
   {
    "referencia": "Lc 1:67-80",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 5:12-28",
    "versiculos": 17
   },
   {
    "referencia": "Pv 3:13-26",
    "versiculos": 14
   },
   {
    "referencia": "Sl 5",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 97,
  "eixo": "O juízo sobre a Assíria mostra que nenhum poder escapa de Deus, e a igreja descansa em paz e santificação.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 20",
   "sectionId": "breve-catecismo-s20"
  }
 },
 {
  "dia": 8,
  "semana": 2,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 97",
    "versiculos": 12
   },
   {
    "referencia": "Is 11",
    "versiculos": 16
   },
   {
    "referencia": "Lc 2:1-20",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 1",
    "versiculos": 12
   },
   {
    "referencia": "Pv 4:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Sl 98",
    "versiculos": 9
   }
  ],
  "totalVersiculos": 78,
  "eixo": "Do tronco de Jessé nasce o Rei justo, e Deus julga com retidão os que afligem o seu povo.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 23",
   "sectionId": "breve-catecismo-s23"
  }
 },
 {
  "dia": 9,
  "semana": 2,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 72",
    "versiculos": 20
   },
   {
    "referencia": "Is 12; 13:1-11",
    "versiculos": 17
   },
   {
    "referencia": "Lc 2:21-40",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 2:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Ec 1:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Sl 96",
    "versiculos": 13
   }
  ],
  "totalVersiculos": 93,
  "eixo": "O cântico da salvação celebra o Deus que salva, e o mistério da iniquidade não vence o Senhor.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 13",
   "sectionId": "galicana-s13"
  }
 },
 {
  "dia": 10,
  "semana": 2,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 33",
    "versiculos": 22
   },
   {
    "referencia": "Is 13:12-22; 14:1-11",
    "versiculos": 22
   },
   {
    "referencia": "Lc 2:41-52",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 2:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Pv 8:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Sl 100",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 77,
  "eixo": "Babilônia cai sob a palavra de Deus, e o povo eleito é guardado na verdade do evangelho.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 31",
   "sectionId": "heidelberg-s31"
  }
 },
 {
  "dia": 11,
  "semana": 2,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 110",
    "versiculos": 7
   },
   {
    "referencia": "Is 14:12-32",
    "versiculos": 21
   },
   {
    "referencia": "Lc 3:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 3:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Pv 8:12-21",
    "versiculos": 10
   },
   {
    "referencia": "Sl 118",
    "versiculos": 29
   }
  ],
  "totalVersiculos": 86,
  "eixo": "O rei orgulhoso é humilhado, e quem não ama a verdade é entregue ao engano.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 25",
   "sectionId": "breve-catecismo-s25"
  }
 },
 {
  "dia": 12,
  "semana": 2,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 90",
    "versiculos": 17
   },
   {
    "referencia": "Is 15; 16",
    "versiculos": 23
   },
   {
    "referencia": "Lc 3:15-22",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 3:6-15",
    "versiculos": 10
   },
   {
    "referencia": "Ec 7:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Sl 122",
    "versiculos": 9
   }
  ],
  "totalVersiculos": 77,
  "eixo": "Moabe chora sem refúgio, e a igreja aprende a não se cansar de fazer o bem.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 7",
   "sectionId": "escocesa-s7"
  }
 },
 {
  "dia": 13,
  "semana": 2,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 93",
    "versiculos": 5
   },
   {
    "referencia": "Is 17; 18; 19:1-15",
    "versiculos": 36
   },
   {
    "referencia": "Lc 3:23-38",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 3:16-18",
    "versiculos": 3
   },
   {
    "referencia": "Pv 9:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Sl 124",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 80,
  "eixo": "Damasco e o Egito são abalados, e o Senhor da paz guarda o seu povo no trabalho e na ordem.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 11",
   "sectionId": "helvetica-s11"
  }
 },
 {
  "dia": 14,
  "semana": 2,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 63",
    "versiculos": 11
   },
   {
    "referencia": "Is 19:16-25; 20",
    "versiculos": 16
   },
   {
    "referencia": "Lc 4:1-13",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Tt 1:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Sl 102",
    "versiculos": 28
   }
  ],
  "totalVersiculos": 89,
  "eixo": "O Egito ferido será curado e conhecerá o Senhor, e a graça acompanha quem espera com paciência.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 18",
   "sectionId": "belga-s18"
  }
 },
 {
  "dia": 15,
  "semana": 3,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 125",
    "versiculos": 5
   },
   {
    "referencia": "Is 21",
    "versiculos": 17
   },
   {
    "referencia": "Lc 4:14-30",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Tt 1:10-16; 2:1-5",
    "versiculos": 12
   },
   {
    "referencia": "Ec 11:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Sl 126",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 65,
  "eixo": "As nações caem sob o juízo de Deus, e a graça que salva ensina a viver piedosamente neste século.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça II",
   "sectionId": "dort-s2"
  }
 },
 {
  "dia": 16,
  "semana": 3,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 127",
    "versiculos": 5
   },
   {
    "referencia": "Is 22",
    "versiculos": 25
   },
   {
    "referencia": "Lc 4:31-44",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Tt 2:6-15",
    "versiculos": 10
   },
   {
    "referencia": "Pv 11:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Sl 128",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 74,
  "eixo": "Jerusalém é chamada ao choro e ao arrependimento, e os anciãos guardam a sã doutrina.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 15",
   "sectionId": "belga-s15"
  }
 },
 {
  "dia": 17,
  "semana": 3,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 149",
    "versiculos": 9
   },
   {
    "referencia": "Is 23; 24",
    "versiculos": 41
   },
   {
    "referencia": "Lc 5:1-11",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "Tt 3:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Pv 12:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Sl 150",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 89,
  "eixo": "Tiro é humilhada e a terra é abalada, e a graça aparece para purificar um povo zeloso de boas obras.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 30",
   "sectionId": "breve-catecismo-s30"
  }
 },
 {
  "dia": 18,
  "semana": 3,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 134",
    "versiculos": 3
   },
   {
    "referencia": "Is 25; 26",
    "versiculos": 33
   },
   {
    "referencia": "Lc 5:12-26",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Tt 3:9-15",
    "versiculos": 7
   },
   {
    "referencia": "Ec 5:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 136",
    "versiculos": 26
   }
  ],
  "totalVersiculos": 91,
  "eixo": "No monte do Senhor a morte é vencida, e a regeneração pela misericórdia renova quem crê.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 19,
  "semana": 3,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 137",
    "versiculos": 9
   },
   {
    "referencia": "Is 27; 28:1-13",
    "versiculos": 26
   },
   {
    "referencia": "Lc 5:27-39",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Fm 1:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 14:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Sl 138",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 75,
  "eixo": "A pedra angular sustenta Sião, e o escravo recebido como irmão mostra a reconciliação em Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VI",
   "sectionId": "westminster-cfw-s6"
  }
 },
 {
  "dia": 20,
  "semana": 3,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 80",
    "versiculos": 19
   },
   {
    "referencia": "Is 28:14-29; 29",
    "versiculos": 40
   },
   {
    "referencia": "Lc 6:1-16",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Fm 1:8-14",
    "versiculos": 7
   },
   {
    "referencia": "Pv 15:1-17",
    "versiculos": 17
   },
   {
    "referencia": "Sl 85",
    "versiculos": 13
   }
  ],
  "totalVersiculos": 112,
  "eixo": "O Deus que ensina o caminho é esperado com justiça, e a comunhão da fé se torna eficaz no amor.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 17",
   "sectionId": "galicana-s17"
  }
 },
 {
  "dia": 21,
  "semana": 3,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 143",
    "versiculos": 12
   },
   {
    "referencia": "Is 30",
    "versiculos": 33
   },
   {
    "referencia": "Lc 6:17-36",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Fm 1:15-25",
    "versiculos": 11
   },
   {
    "referencia": "Ec 12:8-14",
    "versiculos": 7
   },
   {
    "referencia": "Sl 144",
    "versiculos": 15
   }
  ],
  "totalVersiculos": 98,
  "eixo": "O povo que espera é renovado em força, e o coração de Paulo descansa na obediência de Filemom.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 6",
   "sectionId": "escocesa-s6"
  }
 },
 {
  "dia": 22,
  "semana": 4,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 131",
    "versiculos": 3
   },
   {
    "referencia": "Is 31; 32",
    "versiculos": 29
   },
   {
    "referencia": "Lc 6:37-49",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 5:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Pv 16:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Sl 133",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 70,
  "eixo": "O Rei justo reina e o Espírito é derramado, e o dia do Senhor pede vigilância sem medo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 52",
   "sectionId": "heidelberg-s52"
  }
 },
 {
  "dia": 23,
  "semana": 4,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 147",
    "versiculos": 20
   },
   {
    "referencia": "Is 33; 34",
    "versiculos": 41
   },
   {
    "referencia": "Lc 7:1-17",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 1:5-12",
    "versiculos": 8
   },
   {
    "referencia": "Pv 17:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Sl 148",
    "versiculos": 14
   }
  ],
  "totalVersiculos": 114,
  "eixo": "O deserto floresce e os remidos voltam com cânticos, e Deus julga com justiça os perseguidores.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 14",
   "sectionId": "galicana-s14"
  }
 },
 {
  "dia": 24,
  "semana": 4,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 145",
    "versiculos": 21
   },
   {
    "referencia": "Is 35; 36",
    "versiculos": 32
   },
   {
    "referencia": "Lc 7:18-35",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Tt 2:11-14",
    "versiculos": 4
   },
   {
    "referencia": "Ec 3:9-15",
    "versiculos": 7
   },
   {
    "referencia": "Sl 146",
    "versiculos": 10
   }
  ],
  "totalVersiculos": 92,
  "eixo": "Ezequias busca o Senhor na ameaça, e a graça que salva aparece a todos os homens.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 9",
   "sectionId": "escocesa-s9"
  }
 },
 {
  "dia": 25,
  "semana": 4,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 139",
    "versiculos": 24
   },
   {
    "referencia": "Is 37",
    "versiculos": 38
   },
   {
    "referencia": "Lc 7:36-50",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 4:13-18",
    "versiculos": 6
   },
   {
    "referencia": "Pv 18:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Sl 141",
    "versiculos": 10
   }
  ],
  "totalVersiculos": 105,
  "eixo": "O mensageiro de Senaqueribe é derrotado, e os mortos em Cristo ressuscitarão primeiro.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 29",
   "sectionId": "heidelberg-s29"
  }
 },
 {
  "dia": 26,
  "semana": 4,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 8",
    "versiculos": 9
   },
   {
    "referencia": "Is 38; 39",
    "versiculos": 30
   },
   {
    "referencia": "Lc 8:1-21",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 2:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Pv 19:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Sl 13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 85,
  "eixo": "A doença de Ezequias e os tesouros mostrados a Babilônia revelam a fragilidade humana, e Deus nos escolheu para a salvação.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 19",
   "sectionId": "belga-s19"
  }
 },
 {
  "dia": 27,
  "semana": 4,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 27",
    "versiculos": 14
   },
   {
    "referencia": "Mq 1; 2; 3; 4",
    "versiculos": 54
   },
   {
    "referencia": "Lc 8:22-39",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Tt 3:4-7",
    "versiculos": 4
   },
   {
    "referencia": "Ec 8:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Sl 51",
    "versiculos": 19
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Miquéias anuncia juízo e o ajuntamento do remanescente, e a misericórdia de Deus regenera os seus.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 3. A segunda vinda de Cristo",
   "sectionId": "frm-s73"
  }
 },
 {
  "dia": 28,
  "semana": 4,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 123",
    "versiculos": 4
   },
   {
    "referencia": "Mq 5; 6; 7",
    "versiculos": 51
   },
   {
    "referencia": "Lc 8:40-56; 9:1-17",
    "versiculos": 34
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 5:23-28",
    "versiculos": 6
   },
   {
    "referencia": "Pv 20:1-15",
    "versiculos": 15
   },
   {
    "referencia": "Sl 129",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 118,
  "eixo": "O governante nasce em Belém e Deus perdoa a iniquidade do remanescente, e o Deus da paz santifica por completo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXIII",
   "sectionId": "westminster-cfw-s33"
  }
 },
 {
  "dia": 29,
  "semana": 5,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 117",
    "versiculos": 2
   },
   {
    "referencia": "Gn 1",
    "versiculos": 31
   },
   {
    "referencia": "Lc 9:18-27",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "Gl 1:1-17",
    "versiculos": 17
   },
   {
    "referencia": "Pv 21:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Sl 114",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 74,
  "eixo": "O Criador faz o homem à sua imagem, e o Filho nasce para nos livrar do presente século mau.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo II",
   "sectionId": "guanabara-s3"
  }
 },
 {
  "dia": 30,
  "semana": 5,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 3",
    "versiculos": 8
   },
   {
    "referencia": "Gn 2; 3",
    "versiculos": 49
   },
   {
    "referencia": "Mt 1:1-17",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Gl 1:18-24; 2:1-14",
    "versiculos": 21
   },
   {
    "referencia": "Ec 1:12-18",
    "versiculos": 7
   },
   {
    "referencia": "Sl 4",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 110,
  "eixo": "A queda no jardim pede o descendente prometido, e Deus revela o seu Filho para anunciar o evangelho.",
  "trechoConfessional": {
   "referencia": "Confissão Tetrapolitana, Capítulo II",
   "sectionId": "tetrapolitana-s3"
  }
 },
 {
  "dia": 31,
  "semana": 5,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 6",
    "versiculos": 10
   },
   {
    "referencia": "Gn 4; 5",
    "versiculos": 58
   },
   {
    "referencia": "Mt 1:18-25",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Gl 2:15-21; 3:1-14",
    "versiculos": 21
   },
   {
    "referencia": "Pv 22:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Sl 7:1-9",
    "versiculos": 9
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Caim mata o irmão e a morte reina nas gerações, e o Emanuel nasce para salvar o seu povo dos pecados.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo II",
   "sectionId": "artigos-39-s2"
  }
 },
 {
  "dia": 32,
  "semana": 5,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 11",
    "versiculos": 7
   },
   {
    "referencia": "Gn 6; 7",
    "versiculos": 46
   },
   {
    "referencia": "Mt 2:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Gl 3:15-29; 4:1-7",
    "versiculos": 22
   },
   {
    "referencia": "Pv 23:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Sl 12",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 101,
  "eixo": "Noé acha graça e a arca guarda a vida, e na plenitude do tempo Deus envia o seu Filho.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 22",
   "sectionId": "breve-catecismo-s22"
  }
 },
 {
  "dia": 33,
  "semana": 5,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 14",
    "versiculos": 7
   },
   {
    "referencia": "Gn 8; 9",
    "versiculos": 51
   },
   {
    "referencia": "Mt 2:13-23",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "Gl 4:8-31",
    "versiculos": 24
   },
   {
    "referencia": "Ec 2:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Sl 15",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A aliança com Noé promete preservação, e somos filhos da promessa, não da escrava.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 40",
   "sectionId": "catecismo-maior-s40"
  }
 },
 {
  "dia": 34,
  "semana": 5,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 16",
    "versiculos": 11
   },
   {
    "referencia": "Gn 10; 11",
    "versiculos": 64
   },
   {
    "referencia": "Mt 3:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Gl 5:1-22",
    "versiculos": 22
   },
   {
    "referencia": "Pv 24:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 20",
    "versiculos": 9
   }
  ],
  "totalVersiculos": 125,
  "eixo": "As nações se espalham e Babel cai, e Cristo nos libertou para a liberdade do Espírito.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 33",
   "sectionId": "heidelberg-s33"
  }
 },
 {
  "dia": 35,
  "semana": 5,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 21",
    "versiculos": 13
   },
   {
    "referencia": "Gn 12; 13; 14",
    "versiculos": 62
   },
   {
    "referencia": "Mt 3:13-17; 4:1-11",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Gl 5:23-26; 6",
    "versiculos": 22
   },
   {
    "referencia": "Pv 25:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 23",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Abrão é chamado para abençoar as nações, e a nova criação em Cristo é o descanso do povo de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 15",
   "sectionId": "galicana-s15"
  }
 },
 {
  "dia": 36,
  "semana": 6,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 26",
    "versiculos": 12
   },
   {
    "referencia": "Gn 15; 16",
    "versiculos": 37
   },
   {
    "referencia": "Jo 1:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ef 1:1-17",
    "versiculos": 17
   },
   {
    "referencia": "Pv 26:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 28",
    "versiculos": 9
   }
  ],
  "totalVersiculos": 96,
  "eixo": "A promessa a Abrão aponta para a descendência, e o Verbo se fez carne, cheio de graça e verdade.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 35",
   "sectionId": "heidelberg-s35"
  }
 },
 {
  "dia": 37,
  "semana": 6,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 29",
    "versiculos": 11
   },
   {
    "referencia": "Gn 17; 18; 19:1-6",
    "versiculos": 66
   },
   {
    "referencia": "Jo 1:15-28",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ef 1:18-23; 2:1-16",
    "versiculos": 22
   },
   {
    "referencia": "Ec 4:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Sl 30:1-7",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 126,
  "eixo": "A aliança é selada e o filho é anunciado a Sara, e Cristo é cabeça da igreja, que é o seu corpo.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 39",
   "sectionId": "catecismo-maior-s39"
  }
 },
 {
  "dia": 38,
  "semana": 6,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 32",
    "versiculos": 11
   },
   {
    "referencia": "Gn 19:7-38; 20; 21:1-16",
    "versiculos": 66
   },
   {
    "referencia": "Jo 1:29-42",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ef 2:17-22; 3:1-16",
    "versiculos": 22
   },
   {
    "referencia": "Pv 27:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Sl 34:1-10",
    "versiculos": 10
   }
  ],
  "totalVersiculos": 130,
  "eixo": "Sodoma é julgada e Isaque nasce da promessa, e Cristo é a nossa paz, que dos dois fez um só povo.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 37",
   "sectionId": "catecismo-maior-s37"
  }
 },
 {
  "dia": 39,
  "semana": 6,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 36",
    "versiculos": 12
   },
   {
    "referencia": "Gn 21:17-34; 22; 23; 24:1-4",
    "versiculos": 66
   },
   {
    "referencia": "Lc 2:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ef 3:17-21; 4:1-17",
    "versiculos": 22
   },
   {
    "referencia": "Pv 28:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 37:1-11",
    "versiculos": 11
   }
  ],
  "totalVersiculos": 130,
  "eixo": "Isaque é oferecido no monte e Deus provê o cordeiro, e Cristo habita pela fé no coração dos seus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 36",
   "sectionId": "heidelberg-s36"
  }
 },
 {
  "dia": 40,
  "semana": 6,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 39",
    "versiculos": 13
   },
   {
    "referencia": "Gn 24:5-67; 25:1-3",
    "versiculos": 66
   },
   {
    "referencia": "Lc 2:15-28",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ef 4:18-32; 5:1-7",
    "versiculos": 22
   },
   {
    "referencia": "Ec 6:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 40:1-10",
    "versiculos": 10
   }
  ],
  "totalVersiculos": 130,
  "eixo": "A noiva é buscada para Isaque, e a igreja anda em amor, como Cristo nos amou.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 38",
   "sectionId": "catecismo-maior-s38"
  }
 },
 {
  "dia": 41,
  "semana": 6,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 41",
    "versiculos": 13
   },
   {
    "referencia": "Gn 25:4-34; 26",
    "versiculos": 66
   },
   {
    "referencia": "Lc 2:29-40",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Ef 5:8-33",
    "versiculos": 26
   },
   {
    "referencia": "Pv 29:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 44:1-8",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 130,
  "eixo": "Esaú despreza a primogenitura e Isaque semeia na terra, e andamos como filhos da luz.",
  "trechoConfessional": {
   "referencia": "FRM, III. A pessoa e a obra de Cristo — 2. O Filho encarnado de Deus tem uma pessoa divina e duas naturezas",
   "sectionId": "frm-s16"
  }
 },
 {
  "dia": 42,
  "semana": 6,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 47",
    "versiculos": 9
   },
   {
    "referencia": "Gn 27; 28",
    "versiculos": 68
   },
   {
    "referencia": "Jo 1:43-51",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Ef 6",
    "versiculos": 24
   },
   {
    "referencia": "Pv 30:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Sl 48:1-8",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Jacó recebe a bênção e vê a escada para o céu, e a igreja descansa revestida da armadura de Deus.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 27",
   "sectionId": "breve-catecismo-s27"
  }
 },
 {
  "dia": 43,
  "semana": 7,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 48:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Gn 29:1–30:9",
    "versiculos": 44
   },
   {
    "referencia": "Mt 2:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "1Co 1:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 30:7-10",
    "versiculos": 4
   },
   {
    "referencia": "Sl 48:14–49:4",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Jacó recebe a promessa longe de casa, e a sabedoria de Deus se manifesta em Cristo, não na força humana.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 17",
   "sectionId": "belga-s17"
  }
 },
 {
  "dia": 44,
  "semana": 7,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 49:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Gn 30:10–31:41",
    "versiculos": 75
   },
   {
    "referencia": "Jo 1:1-13",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 1:10-25",
    "versiculos": 16
   },
   {
    "referencia": "Pv 30:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Sl 49:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "Deus guarda Jacó em meio a enganos, e a igreja aprende que o Salvador prometido é o fundamento da fé.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 32",
   "sectionId": "heidelberg-s32"
  }
 },
 {
  "dia": 45,
  "semana": 7,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 49:17–50:2",
    "versiculos": 6
   },
   {
    "referencia": "Gn 31:42–34:9",
    "versiculos": 75
   },
   {
    "referencia": "Jo 1:14-25",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "1Co 1:26–2:10",
    "versiculos": 16
   },
   {
    "referencia": "Pv 30:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Sl 50:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "A família da aliança cresce sob a mão de Deus, e o Cristo manifestado julga a sabedoria deste mundo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 10",
   "sectionId": "belga-s10"
  }
 },
 {
  "dia": 46,
  "semana": 7,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 50:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Gn 34:10–36:24",
    "versiculos": 75
   },
   {
    "referencia": "Jo 1:26-38",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 2:11–3:9",
    "versiculos": 15
   },
   {
    "referencia": "Pv 30:21-25",
    "versiculos": 5
   },
   {
    "referencia": "Sl 50:15-20",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "Deus abençoa Jacó apesar de Labão, e quem é de Cristo recebe do Espírito o que o olho não viu.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 1",
   "sectionId": "heidelberg-s1"
  }
 },
 {
  "dia": 47,
  "semana": 7,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 50:21–51:3",
    "versiculos": 6
   },
   {
    "referencia": "Gn 36:25–38:20",
    "versiculos": 75
   },
   {
    "referencia": "Jo 1:39-50",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "1Co 3:10–4:2",
    "versiculos": 16
   },
   {
    "referencia": "Pv 30:26-30",
    "versiculos": 5
   },
   {
    "referencia": "Sl 51:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "Jacó volta e luta com Deus, e o povo de Deus é chamado a não se gloriar senão no Senhor.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VIII",
   "sectionId": "westminster-cfw-s8"
  }
 },
 {
  "dia": 48,
  "semana": 7,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 51:10-15",
    "versiculos": 6
   },
   {
    "referencia": "Gn 38:21–41:19",
    "versiculos": 75
   },
   {
    "referencia": "Jo 1:51–2:12",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 4:3-18",
    "versiculos": 16
   },
   {
    "referencia": "Pv 30:31–31:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 51:16–52:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "José é vendido e a promessa parece cair, e a igreja é templo onde o Salvador se manifesta com santidade.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 20",
   "sectionId": "belga-s20"
  }
 },
 {
  "dia": 49,
  "semana": 7,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 52:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Gn 41:20–42:38",
    "versiculos": 76
   },
   {
    "referencia": "Jo 2:13-25",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 4:19–5:13",
    "versiculos": 16
   },
   {
    "referencia": "Pv 31:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 52:9–53:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Deus prepara José no cárcere para salvar muitos, e Cristo é a nossa sabedoria, justiça e redenção.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 21",
   "sectionId": "breve-catecismo-s21"
  }
 },
 {
  "dia": 50,
  "semana": 8,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 53:6–54:5",
    "versiculos": 6
   },
   {
    "referencia": "Gn 43:1–44:1",
    "versiculos": 35
   },
   {
    "referencia": "Mc 1:1-10",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Co 6:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 31:8-11",
    "versiculos": 4
   },
   {
    "referencia": "Sl 54:6–55:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 73,
  "eixo": "José se revela aos irmãos e perdoa, e o batismo nos une a Cristo para uma vida nova de oração e unidade.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 71",
   "sectionId": "heidelberg-s71"
  }
 },
 {
  "dia": 51,
  "semana": 8,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 55:5-11",
    "versiculos": 7
   },
   {
    "referencia": "Gn 44:2–45:27",
    "versiculos": 60
   },
   {
    "referencia": "Mc 1:11-26",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Co 6:13–7:12",
    "versiculos": 20
   },
   {
    "referencia": "Pv 31:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 55:12-18",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Deus sustenta a família de Jacó no Egito, e a igreja ora e foge da imoralidade como corpo de Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 34",
   "sectionId": "belga-s34"
  }
 },
 {
  "dia": 52,
  "semana": 8,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 55:19–56:2",
    "versiculos": 7
   },
   {
    "referencia": "Gn 45:28–47:25",
    "versiculos": 60
   },
   {
    "referencia": "Mc 1:27-42",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Co 7:13-32",
    "versiculos": 20
   },
   {
    "referencia": "Pv 31:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 56:3-9",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Jacó abençoa os filhos antes de morrer, e ninguém deve buscar o seu próprio bem, mas o do outro, em oração uns pelos outros.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXVIII",
   "sectionId": "westminster-cfw-s28"
  }
 },
 {
  "dia": 53,
  "semana": 8,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 56:10–57:3",
    "versiculos": 7
   },
   {
    "referencia": "Gn 47:26–49:31",
    "versiculos": 59
   },
   {
    "referencia": "Mc 1:43–2:14",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "1Co 7:33–8:12",
    "versiculos": 20
   },
   {
    "referencia": "Pv 31:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 57:4-10",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Deus ouve o clamor de Israel no Egito, e a igreja, batizada em Cristo, intercede pelos que sofrem sem tropeçar o irmão.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 94",
   "sectionId": "breve-catecismo-s94"
  }
 },
 {
  "dia": 54,
  "semana": 8,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 57:11–58:6",
    "versiculos": 7
   },
   {
    "referencia": "Gn 49:32–50:26; Êx 1:1–2:10",
    "versiculos": 60
   },
   {
    "referencia": "Mc 2:15–3:2",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Co 8:13–9:19",
    "versiculos": 20
   },
   {
    "referencia": "Pv 31:27-31",
    "versiculos": 5
   },
   {
    "referencia": "Sl 58:7–59:2",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Moisés é chamado na sarça ardente, e fugimos da idolatria para servir ao Deus vivo em oração.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 23",
   "sectionId": "helvetica-s23"
  }
 },
 {
  "dia": 55,
  "semana": 8,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 59:3-9",
    "versiculos": 7
   },
   {
    "referencia": "Êx 2:11–4:24",
    "versiculos": 61
   },
   {
    "referencia": "Mc 3:3-18",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Co 9:20–10:13",
    "versiculos": 21
   },
   {
    "referencia": "Ec 9:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 59:10-16",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Deus promete libertar o seu povo, e a rocha que acompanhava Israel era Cristo, ouvido nas orações do seu povo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 72",
   "sectionId": "heidelberg-s72"
  }
 },
 {
  "dia": 56,
  "semana": 8,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 59:17–60:6",
    "versiculos": 7
   },
   {
    "referencia": "Êx 4:25–6:30",
    "versiculos": 60
   },
   {
    "referencia": "Mc 3:19-35",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "1Co 10:14-33",
    "versiculos": 20
   },
   {
    "referencia": "Ec 9:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Sl 60:7–61:1",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O Senhor renova a promessa a Moisés, e a igreja participa da mesa do Senhor em comunhão e oração pela unidade.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXI",
   "sectionId": "westminster-cfw-s21"
  }
 },
 {
  "dia": 57,
  "semana": 9,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 61:2-5",
    "versiculos": 4
   },
   {
    "referencia": "Êx 7:1–8:10",
    "versiculos": 35
   },
   {
    "referencia": "Mc 4:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "1Co 11:1-18",
    "versiculos": 18
   },
   {
    "referencia": "Ec 9:11-13",
    "versiculos": 3
   },
   {
    "referencia": "Sl 61:6–62:1",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 76,
  "eixo": "Deus confronta Faraó com sinais, e na ceia a igreja anuncia a morte do Senhor até que ele venha.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 22",
   "sectionId": "belga-s22"
  }
 },
 {
  "dia": 58,
  "semana": 9,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 62:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Êx 8:11–10:2",
    "versiculos": 59
   },
   {
    "referencia": "Mc 4:13-34",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 11:19–12:14",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:14-17",
    "versiculos": 4
   },
   {
    "referencia": "Sl 62:7-11",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 125,
  "eixo": "O juízo sobre o Egito mostra o poder de Deus, e o corpo de Cristo, com muitos membros, recebe dons para edificar.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 18",
   "sectionId": "galicana-s18"
  }
 },
 {
  "dia": 59,
  "semana": 9,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 62:12–63:4",
    "versiculos": 5
   },
   {
    "referencia": "Êx 10:3–12:22",
    "versiculos": 59
   },
   {
    "referencia": "Mc 4:35–5:14",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Co 12:15–13:13",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:18–10:3",
    "versiculos": 4
   },
   {
    "referencia": "Sl 63:5-9",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A Páscoa guarda Israel pelo sangue do cordeiro, e o amor é o caminho sobremodo excelente dos justificados.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 60",
   "sectionId": "heidelberg-s60"
  }
 },
 {
  "dia": 60,
  "semana": 9,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 63:10–64:3",
    "versiculos": 5
   },
   {
    "referencia": "Êx 12:23–14:9",
    "versiculos": 60
   },
   {
    "referencia": "Mc 5:15-35",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Co 14:1-31",
    "versiculos": 31
   },
   {
    "referencia": "Ec 10:4-7",
    "versiculos": 4
   },
   {
    "referencia": "Sl 64:4-8",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Israel sai do Egito pela mão forte de Deus, e a fé que justifica vive da ressurreição de Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 61",
   "sectionId": "heidelberg-s61"
  }
 },
 {
  "dia": 61,
  "semana": 9,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 64:9–65:3",
    "versiculos": 5
   },
   {
    "referencia": "Êx 14:10–16:10",
    "versiculos": 59
   },
   {
    "referencia": "Mc 5:36–6:13",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Co 14:32–15:21",
    "versiculos": 30
   },
   {
    "referencia": "Ec 10:8-11",
    "versiculos": 4
   },
   {
    "referencia": "Sl 65:4-8",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 124,
  "eixo": "O mar se abre e o povo canta, e as línguas e profecias servem à edificação, não à vaidade.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XI",
   "sectionId": "westminster-cfw-s11"
  }
 },
 {
  "dia": 62,
  "semana": 9,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 65:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Êx 16:11–18:18",
    "versiculos": 60
   },
   {
    "referencia": "Mc 6:14-35",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 15:22-51",
    "versiculos": 30
   },
   {
    "referencia": "Ec 10:12-15",
    "versiculos": 4
   },
   {
    "referencia": "Sl 66:1-5",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Deus dá maná e água no deserto, e quem foi justificado pela fé trabalha firme na obra do Senhor.",
  "trechoConfessional": {
   "referencia": "FRM, I. A doutrina de Deus — 7. Deus se revelou de maneira plena e total em Jesus Cristo",
   "sectionId": "frm-s9"
  }
 },
 {
  "dia": 63,
  "semana": 9,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 66:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Êx 18:19–20:26",
    "versiculos": 60
   },
   {
    "referencia": "Mc 6:36-56",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Co 15:52–16:24",
    "versiculos": 31
   },
   {
    "referencia": "Ec 10:16-19",
    "versiculos": 4
   },
   {
    "referencia": "Sl 66:11-15",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 126,
  "eixo": "No Sinai Deus fala e dá a lei, e a igreja se firma na graça, vigiando e permanecendo na fé.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 23",
   "sectionId": "belga-s23"
  }
 },
 {
  "dia": 64,
  "semana": 10,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 66:16-19",
    "versiculos": 4
   },
   {
    "referencia": "Êx 21:1–22:4",
    "versiculos": 40
   },
   {
    "referencia": "Jo 3:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "2Co 1:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Ec 10:20-20; Pv 1:1-2",
    "versiculos": 3
   },
   {
    "referencia": "Sl 66:20–67:3",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 73,
  "eixo": "A lei ordena a vida do povo redimido, e Deus nos consola para consolarmos os outros em Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 13",
   "sectionId": "belga-s13"
  }
 },
 {
  "dia": 65,
  "semana": 10,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 67:4–68:1",
    "versiculos": 5
   },
   {
    "referencia": "Êx 22:5–24:9",
    "versiculos": 69
   },
   {
    "referencia": "Jo 3:13-33",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Co 1:11–2:4",
    "versiculos": 18
   },
   {
    "referencia": "Pv 1:3-6",
    "versiculos": 4
   },
   {
    "referencia": "Sl 68:2-6",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Deus guarda o seu povo no caminho, e a providência se vê no ministério que não desanima.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 27",
   "sectionId": "heidelberg-s27"
  }
 },
 {
  "dia": 66,
  "semana": 10,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 68:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Êx 24:10–26:20",
    "versiculos": 69
   },
   {
    "referencia": "Jo 3:34–4:18",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Co 2:5–3:4",
    "versiculos": 17
   },
   {
    "referencia": "Pv 1:7-10",
    "versiculos": 4
   },
   {
    "referencia": "Sl 68:12-16",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 121,
  "eixo": "O tabernáculo é desenhado por Deus, e a glória da nova aliança supera a da antiga em Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo V",
   "sectionId": "westminster-cfw-s5"
  }
 },
 {
  "dia": 67,
  "semana": 10,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 68:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Êx 26:21–28:30",
    "versiculos": 68
   },
   {
    "referencia": "Jo 4:19-38",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "2Co 3:5–4:4",
    "versiculos": 18
   },
   {
    "referencia": "Pv 1:11-14",
    "versiculos": 4
   },
   {
    "referencia": "Sl 68:22-26",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 120,
  "eixo": "A glória de Deus habita no meio do povo, e quem está em Cristo é nova criatura pela providência da graça.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 11",
   "sectionId": "breve-catecismo-s11"
  }
 },
 {
  "dia": 68,
  "semana": 10,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 68:27-31",
    "versiculos": 5
   },
   {
    "referencia": "Êx 28:31–30:10",
    "versiculos": 69
   },
   {
    "referencia": "Jo 4:39–5:5",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Co 4:5–5:4",
    "versiculos": 18
   },
   {
    "referencia": "Pv 1:15-18",
    "versiculos": 4
   },
   {
    "referencia": "Sl 68:32–69:1",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Arão e os sacerdotes servem diante de Deus, e o embaixador de Cristo roga: reconciliai-vos com Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 28",
   "sectionId": "heidelberg-s28"
  }
 },
 {
  "dia": 69,
  "semana": 10,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 69:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Êx 30:11–32:24",
    "versiculos": 70
   },
   {
    "referencia": "Jo 5:6-26",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Co 5:5-21",
    "versiculos": 17
   },
   {
    "referencia": "Pv 1:19-22",
    "versiculos": 4
   },
   {
    "referencia": "Sl 69:7-11",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 122,
  "eixo": "O bezerro de ouro expõe a idolatria, e a igreja se separa do jugo desigual para ser templo do Deus vivo.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 6",
   "sectionId": "helvetica-s6"
  }
 },
 {
  "dia": 70,
  "semana": 10,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 69:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Êx 32:25–34:35",
    "versiculos": 69
   },
   {
    "referencia": "Jo 5:27-47",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "2Co 6",
    "versiculos": 18
   },
   {
    "referencia": "Pv 1:23-26",
    "versiculos": 4
   },
   {
    "referencia": "Sl 69:17-21",
    "versiculos": 5
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Moisés intercede e Deus renova a aliança, e a providência sustenta o povo que volta ao Senhor.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 8",
   "sectionId": "galicana-s8"
  }
 },
 {
  "dia": 71,
  "semana": 11,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 69:22-27",
    "versiculos": 6
   },
   {
    "referencia": "Êx 35:1-31",
    "versiculos": 31
   },
   {
    "referencia": "Mc 7:1-11",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "2Co 7:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 1:27-30",
    "versiculos": 4
   },
   {
    "referencia": "Sl 69:28-33",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 70,
  "eixo": "O povo oferece com coração disposto para o tabernáculo, e Deus consola os abatidos e chama ao arrependimento.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo X",
   "sectionId": "westminster-cfw-s10"
  }
 },
 {
  "dia": 72,
  "semana": 11,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 69:34–70:4",
    "versiculos": 7
   },
   {
    "referencia": "Êx 35:32–37:10",
    "versiculos": 52
   },
   {
    "referencia": "Mc 7:12-30",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 7:13–8:18",
    "versiculos": 22
   },
   {
    "referencia": "Pv 1:31–2:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 70:5–71:6",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 112,
  "eixo": "A obra do tabernáculo é concluída e a glória enche a tenda, e a generosidade dos santos supre os necessitados.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 86",
   "sectionId": "heidelberg-s86"
  }
 },
 {
  "dia": 73,
  "semana": 11,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 71:7-13",
    "versiculos": 7
   },
   {
    "referencia": "Êx 37:11–39:3",
    "versiculos": 53
   },
   {
    "referencia": "Mc 7:31–8:12",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 8:19–9:15",
    "versiculos": 21
   },
   {
    "referencia": "Pv 2:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 71:14-20",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Rute se apega a Noemi e ao Deus de Israel, e quem semeia com generosidade colhe com generosidade.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIII",
   "sectionId": "westminster-cfw-s13"
  }
 },
 {
  "dia": 74,
  "semana": 11,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 71:21–72:3",
    "versiculos": 7
   },
   {
    "referencia": "Êx 39:4–40:12",
    "versiculos": 52
   },
   {
    "referencia": "Mc 8:13-31",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 10:1–11:3",
    "versiculos": 21
   },
   {
    "referencia": "Pv 2:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 72:4-10",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Boaz resgata Rute e a linhagem de Davi avança, e a vocação eficaz produz frutos de justiça.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 31",
   "sectionId": "breve-catecismo-s31"
  }
 },
 {
  "dia": 75,
  "semana": 11,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 72:11-17",
    "versiculos": 7
   },
   {
    "referencia": "Êx 40:13-38; Rt 1:1–2:5",
    "versiculos": 53
   },
   {
    "referencia": "Mc 8:32–9:12",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 11:4-24",
    "versiculos": 21
   },
   {
    "referencia": "Pv 2:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 72:18–73:4",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Jonas foge e Deus o alcança na tempestade, e o poder de Cristo se aperfeiçoa na fraqueza do apóstolo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 87",
   "sectionId": "heidelberg-s87"
  }
 },
 {
  "dia": 76,
  "semana": 11,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 73:5-11",
    "versiculos": 7
   },
   {
    "referencia": "Rt 2:6–4:17",
    "versiculos": 53
   },
   {
    "referencia": "Mc 9:13-31",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 11:25–12:13",
    "versiculos": 22
   },
   {
    "referencia": "Pv 2:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 73:12-18",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Nínive se arrepende com a pregação de Jonas, e a igreja examina a si mesma para andar na fé.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 14",
   "sectionId": "helvetica-s14"
  }
 },
 {
  "dia": 77,
  "semana": 11,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 73:19-25",
    "versiculos": 7
   },
   {
    "referencia": "Rt 4:18-22; Jn 1:1–4:11",
    "versiculos": 53
   },
   {
    "referencia": "Mc 9:32-50",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Co 12:14–13:13",
    "versiculos": 21
   },
   {
    "referencia": "Pv 3:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 73:26–74:4",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Jonas aprende a misericórdia de Deus para com as nações, e a graça de Cristo basta para a boa obra do povo chamado.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 87",
   "sectionId": "breve-catecismo-s87"
  }
 },
 {
  "dia": 78,
  "semana": 12,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 74:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Ob 1; Na 1:1-11",
    "versiculos": 32
   },
   {
    "referencia": "Jo 6:1-16",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Hb 1:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Pv 3:6-9",
    "versiculos": 4
   },
   {
    "referencia": "Sl 74:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 70,
  "eixo": "Obadias anuncia juízo sobre Edom, e Deus falou nestes últimos dias pelo Filho, herdeiro de todas as coisas.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 49",
   "sectionId": "heidelberg-s49"
  }
 },
 {
  "dia": 79,
  "semana": 12,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 74:17-23",
    "versiculos": 7
   },
   {
    "referencia": "Na 1:12–3:19; Hc 1:1–2:1",
    "versiculos": 54
   },
   {
    "referencia": "Jo 6:17-44",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Hb 1:7–2:2",
    "versiculos": 10
   },
   {
    "referencia": "Pv 3:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 75:1-7",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Naum proclama a queda de Nínive, e Cristo, maior que os anjos, sustenta o universo pela palavra do seu poder.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 11",
   "sectionId": "helvetica-s11"
  }
 },
 {
  "dia": 80,
  "semana": 12,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 75:8–76:4",
    "versiculos": 7
   },
   {
    "referencia": "Hc 2:2–3:19; Ag 1:1–2:1",
    "versiculos": 54
   },
   {
    "referencia": "Jo 6:45–7:1",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Hb 2:3-12",
    "versiculos": 10
   },
   {
    "referencia": "Pv 3:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 76:5-11",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Habacuque espera em meio à violência, e o justo viverá pela fé, olhando para Jesus, autor da salvação.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 11",
   "sectionId": "escocesa-s11"
  }
 },
 {
  "dia": 81,
  "semana": 12,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 76:12–77:6",
    "versiculos": 7
   },
   {
    "referencia": "Ag 2:2-23; Dn 1:1–2:11",
    "versiculos": 54
   },
   {
    "referencia": "Jo 7:2-28",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Hb 2:13–3:4",
    "versiculos": 10
   },
   {
    "referencia": "Pv 3:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 77:7-13",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 110,
  "eixo": "Ageu chama o povo a reconstruir a casa de Deus, e Cristo é fiel como Filho sobre a casa de Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 82,
  "semana": 12,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 77:14-20",
    "versiculos": 7
   },
   {
    "referencia": "Dn 2:12–3:17",
    "versiculos": 55
   },
   {
    "referencia": "Jo 7:29–8:3",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Hb 3:5-15",
    "versiculos": 11
   },
   {
    "referencia": "Pv 3:25-29",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:1-7",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Daniel e os amigos permanecem fiéis na corte, e o sumo sacerdote que intercede conhece as nossas fraquezas.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 23",
   "sectionId": "breve-catecismo-s23"
  }
 },
 {
  "dia": 83,
  "semana": 12,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 78:8-14",
    "versiculos": 7
   },
   {
    "referencia": "Dn 3:18–5:4",
    "versiculos": 54
   },
   {
    "referencia": "Jo 8:4-31",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Hb 3:16–4:6",
    "versiculos": 10
   },
   {
    "referencia": "Pv 3:30-34",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:15-21",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Deus humilha Nabucodonosor e guarda os seus na fornalha, e há descanso para o povo de Deus em Cristo.",
  "trechoConfessional": {
   "referencia": "FRM, III. A pessoa e a obra de Cristo — 1. A glória de Cristo",
   "sectionId": "frm-s15"
  }
 },
 {
  "dia": 84,
  "semana": 12,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 78:22-28",
    "versiculos": 7
   },
   {
    "referencia": "Dn 5:5–6:28",
    "versiculos": 55
   },
   {
    "referencia": "Jo 8:32-59",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Hb 4:7-16",
    "versiculos": 10
   },
   {
    "referencia": "Pv 3:35–4:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:29-35",
    "versiculos": 7
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Daniel é guardado na cova dos leões, e Cristo glorificado intercede pelos que se aproximam de Deus por ele.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 51",
   "sectionId": "heidelberg-s51"
  }
 },
 {
  "dia": 85,
  "semana": 13,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 6:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Lv 1:1–3:5",
    "versiculos": 38
   },
   {
    "referencia": "Mc 10:1-9",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Pv 4:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:36-41",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "O sacrifício é ordenado por Deus para um povo pecador, e o evangelho de Cristo é poder de Deus para a salvação de todo o que crê.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo IX",
   "sectionId": "artigos-39-s9"
  }
 },
 {
  "dia": 86,
  "semana": 13,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 78:42-47",
    "versiculos": 6
   },
   {
    "referencia": "Lv 3:6–6:4",
    "versiculos": 70
   },
   {
    "referencia": "Mc 10:10-22",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:12-28",
    "versiculos": 17
   },
   {
    "referencia": "Pv 4:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:48-53",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "As ofertas expõem a culpa que precisa de expiação, e a ira de Deus se revela contra a impiedade que suprime a verdade.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 8",
   "sectionId": "helvetica-s8"
  }
 },
 {
  "dia": 87,
  "semana": 13,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 78:54-59",
    "versiculos": 6
   },
   {
    "referencia": "Lv 6:5–8:6",
    "versiculos": 70
   },
   {
    "referencia": "Mc 10:23-34",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:29–2:14",
    "versiculos": 18
   },
   {
    "referencia": "Pv 4:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:60-65",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "A santidade do altar julga o pecado do sacerdote e do povo, e ninguém se justifica diante de Deus pela própria justiça.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VI",
   "sectionId": "westminster-cfw-s6"
  }
 },
 {
  "dia": 88,
  "semana": 13,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 78:66-71",
    "versiculos": 6
   },
   {
    "referencia": "Lv 8:7–10:15",
    "versiculos": 69
   },
   {
    "referencia": "Mc 10:35-47",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 2:15–3:3",
    "versiculos": 18
   },
   {
    "referencia": "Pv 4:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:72–79:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Os sacerdotes são consagrados e o fogo estranho é julgado, e a lei mostra o pecado para calar toda boca diante de Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 7",
   "sectionId": "heidelberg-s7"
  }
 },
 {
  "dia": 89,
  "semana": 13,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 79:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Lv 10:16–13:10",
    "versiculos": 70
   },
   {
    "referencia": "Mc 10:48–11:8",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 3:4-21",
    "versiculos": 18
   },
   {
    "referencia": "Pv 4:25–5:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 79:12–80:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A impureza do corpo ensina a gravidade da queda, e a justiça de Deus se manifesta pela fé em Jesus Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 14",
   "sectionId": "belga-s14"
  }
 },
 {
  "dia": 90,
  "semana": 13,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 80:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Lv 13:11–14:20",
    "versiculos": 69
   },
   {
    "referencia": "Mc 11:9-20",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 3:22–4:7",
    "versiculos": 17
   },
   {
    "referencia": "Pv 5:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 80:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "A lepra é examinada e purificada com sangue, e Abraão creu em Deus, e isso lhe foi imputado como justiça.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça III e IV",
   "sectionId": "dort-s3"
  }
 },
 {
  "dia": 91,
  "semana": 13,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 80:17–81:3",
    "versiculos": 6
   },
   {
    "referencia": "Lv 14:21–15:33",
    "versiculos": 70
   },
   {
    "referencia": "Mc 11:21-33",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 4:8-25",
    "versiculos": 18
   },
   {
    "referencia": "Pv 5:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 81:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A purificação aponta para a restauração do pecador, e a promessa descansa na graça, não no mérito da lei.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 8",
   "sectionId": "heidelberg-s8"
  }
 },
 {
  "dia": 92,
  "semana": 14,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 32:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Lv 16:1–17:7",
    "versiculos": 41
   },
   {
    "referencia": "Mc 12:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Rm 5:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 5:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 81:10-15",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 81,
  "eixo": "O dia da expiação cobre o pecado do povo com sangue, e justificados pela fé temos paz com Deus por Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 21",
   "sectionId": "heidelberg-s21"
  }
 },
 {
  "dia": 93,
  "semana": 14,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 81:16–82:5",
    "versiculos": 6
   },
   {
    "referencia": "Lv 17:8–19:36",
    "versiculos": 75
   },
   {
    "referencia": "Mc 12:9-21",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 5:11–6:5",
    "versiculos": 16
   },
   {
    "referencia": "Pv 5:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 82:6–83:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "O sangue é vida e pertence ao Senhor, e o amor de Deus se prova na morte de Cristo pelos pecadores.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIV",
   "sectionId": "westminster-cfw-s14"
  }
 },
 {
  "dia": 94,
  "semana": 14,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 83:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Lv 19:37–22:23",
    "versiculos": 75
   },
   {
    "referencia": "Mc 12:22-33",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 6:6-22",
    "versiculos": 17
   },
   {
    "referencia": "Pv 5:23–6:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 83:10-15",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "A santidade ordena o amor ao próximo, e mortos para o pecado vivemos para Deus em Cristo Jesus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 20",
   "sectionId": "heidelberg-s20"
  }
 },
 {
  "dia": 95,
  "semana": 14,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 83:16–84:3",
    "versiculos": 6
   },
   {
    "referencia": "Lv 22:24–24:21",
    "versiculos": 75
   },
   {
    "referencia": "Mc 12:34–13:1",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 6:23–7:15",
    "versiculos": 16
   },
   {
    "referencia": "Pv 6:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 84:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "As festas guardam a memória da redenção, e a verdadeira fé recebe Cristo e descansa nele para a vida eterna.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 86",
   "sectionId": "breve-catecismo-s86"
  }
 },
 {
  "dia": 96,
  "semana": 14,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 84:10–85:3",
    "versiculos": 6
   },
   {
    "referencia": "Lv 24:22–26:18",
    "versiculos": 75
   },
   {
    "referencia": "Mc 13:2-13",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 7:16–8:6",
    "versiculos": 16
   },
   {
    "referencia": "Pv 6:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 85:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "O blasfemo é julgado e a terra guarda o sábado, e a lei espiritual expõe o pecado que habita em nós.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 24",
   "sectionId": "belga-s24"
  }
 },
 {
  "dia": 97,
  "semana": 14,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 85:10–86:2",
    "versiculos": 6
   },
   {
    "referencia": "Lv 26:19–27:34; Nm 1:1-13",
    "versiculos": 75
   },
   {
    "referencia": "Mc 13:14-25",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 8:7-23",
    "versiculos": 17
   },
   {
    "referencia": "Pv 6:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 86:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "As bênçãos e maldições da aliança chamam ao arrependimento, e nenhuma condenação há para os que estão em Cristo.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo XII",
   "sectionId": "artigos-39-s12"
  }
 },
 {
  "dia": 98,
  "semana": 14,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 86:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Nm 1:14–2:34",
    "versiculos": 75
   },
   {
    "referencia": "Mc 13:26-37",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 8:24-39",
    "versiculos": 16
   },
   {
    "referencia": "Pv 6:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 86:15–87:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "O povo é contado para a marcha e para a guerra santa, e o Espírito intercede pelos santos com gemidos inexprimíveis.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XV",
   "sectionId": "westminster-cfw-s15"
  }
 },
 {
  "dia": 99,
  "semana": 15,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 38:1-22",
    "versiculos": 22
   },
   {
    "referencia": "Nm 3:1-29",
    "versiculos": 29
   },
   {
    "referencia": "Jo 9:1-9",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 6:25-29",
    "versiculos": 5
   },
   {
    "referencia": "Sl 87:4–88:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 81,
  "eixo": "Os levitas são separados para o serviço do tabernáculo, e Deus tem misericórdia de quem ele quer, sem injustiça.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 33",
   "sectionId": "breve-catecismo-s33"
  }
 },
 {
  "dia": 100,
  "semana": 15,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 88:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Nm 3:30–5:1",
    "versiculos": 72
   },
   {
    "referencia": "Jo 9:10-21",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:11-27",
    "versiculos": 17
   },
   {
    "referencia": "Pv 6:30-34",
    "versiculos": 5
   },
   {
    "referencia": "Sl 88:9-14",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A impureza é afastada do acampamento, e Cristo é o fim da lei para justiça de todo o que crê.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 59",
   "sectionId": "heidelberg-s59"
  }
 },
 {
  "dia": 101,
  "semana": 15,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 88:15–89:2",
    "versiculos": 6
   },
   {
    "referencia": "Nm 5:2–7:15",
    "versiculos": 72
   },
   {
    "referencia": "Jo 9:22-33",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:28–10:11",
    "versiculos": 17
   },
   {
    "referencia": "Pv 6:35–7:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "As ofertas dos príncipes enchem o altar, e a palavra da fé está perto, na boca e no coração.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo XI",
   "sectionId": "artigos-39-s11"
  }
 },
 {
  "dia": 102,
  "semana": 15,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 89:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Nm 7:16-87",
    "versiculos": 72
   },
   {
    "referencia": "Jo 9:34–10:5",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 10:12–11:7",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:15-20",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "Os levitas são purificados para servir, e quem invoca o nome do Senhor será salvo.",
  "trechoConfessional": {
   "referencia": "Confissão de Genebra, Artigo IX",
   "sectionId": "genebra-s9"
  }
 },
 {
  "dia": 103,
  "semana": 15,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 89:21-26",
    "versiculos": 6
   },
   {
    "referencia": "Nm 7:88–10:21",
    "versiculos": 72
   },
   {
    "referencia": "Jo 10:6-17",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 11:8-23",
    "versiculos": 16
   },
   {
    "referencia": "Pv 7:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:27-32",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "O povo parte do Sinai sob a nuvem, e os ramos enxertados vivem da raiz que os sustenta.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça II",
   "sectionId": "dort-s2"
  }
 },
 {
  "dia": 104,
  "semana": 15,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 89:33-38",
    "versiculos": 6
   },
   {
    "referencia": "Nm 10:22–13:6",
    "versiculos": 72
   },
   {
    "referencia": "Jo 10:18-30",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Rm 11:24–12:4",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:39-44",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "Os espias veem a terra e o povo murmura em incredulidade, e o corpo de Cristo é um só, com muitos membros.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 70",
   "sectionId": "catecismo-maior-s70"
  }
 },
 {
  "dia": 105,
  "semana": 15,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 89:45-50",
    "versiculos": 6
   },
   {
    "referencia": "Nm 13:7–14:45",
    "versiculos": 72
   },
   {
    "referencia": "Jo 10:31-42",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "Rm 12:5-21",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:51–90:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A geração incrédula cai no deserto, e o amor sem hipocrisia vence o mal com o bem.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 15",
   "sectionId": "helvetica-s15"
  }
 },
 {
  "dia": 106,
  "semana": 16,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 51:1-19",
    "versiculos": 19
   },
   {
    "referencia": "Nm 15:1-27",
    "versiculos": 27
   },
   {
    "referencia": "Jo 11:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Rm 13:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 7:25–8:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 90:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 81,
  "eixo": "As ofertas acompanham a entrada na terra, e a autoridade é serva de Deus para o bem do povo.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 9",
   "sectionId": "helvetica-s9"
  }
 },
 {
  "dia": 107,
  "semana": 16,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 90:11-16",
    "versiculos": 6
   },
   {
    "referencia": "Nm 15:28–17:2",
    "versiculos": 66
   },
   {
    "referencia": "Jo 11:16-37",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Rm 13:10–14:10",
    "versiculos": 15
   },
   {
    "referencia": "Pv 8:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 90:17–91:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "Coré se rebela contra a ordem de Deus, e o amor é o cumprimento da lei na vida comum.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 88",
   "sectionId": "heidelberg-s88"
  }
 },
 {
  "dia": 108,
  "semana": 16,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 91:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Nm 17:3–20:1",
    "versiculos": 66
   },
   {
    "referencia": "Jo 11:38–12:1",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Rm 14:11–15:1",
    "versiculos": 14
   },
   {
    "referencia": "Pv 8:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 91:12–92:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A vara de Arão floresce e as cinzas purificam, e os fracos e fortes se acolhem para a glória de Deus.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 35",
   "sectionId": "breve-catecismo-s35"
  }
 },
 {
  "dia": 109,
  "semana": 16,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 92:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Nm 20:2–22:3",
    "versiculos": 66
   },
   {
    "referencia": "Jo 12:2-23",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:2-16",
    "versiculos": 15
   },
   {
    "referencia": "Pv 8:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 92:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "Moisés fere a rocha e a serpente de bronze é levantada, e Cristo acolheu os gentios para louvor da misericórdia.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 89",
   "sectionId": "heidelberg-s89"
  }
 },
 {
  "dia": 110,
  "semana": 16,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 92:14–93:4",
    "versiculos": 6
   },
   {
    "referencia": "Nm 22:4–23:29",
    "versiculos": 67
   },
   {
    "referencia": "Jo 12:24-45",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:17-31",
    "versiculos": 15
   },
   {
    "referencia": "Pv 8:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 93:5–94:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "Balaão é detido e abençoa o povo que queria amaldiçoar, e o Deus da esperança enche de alegria e paz.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 16",
   "sectionId": "helvetica-s16"
  }
 },
 {
  "dia": 111,
  "semana": 16,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 94:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Nm 23:30–26:22",
    "versiculos": 66
   },
   {
    "referencia": "Jo 12:46–13:16",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:32–16:12",
    "versiculos": 14
   },
   {
    "referencia": "Pv 8:23-27",
    "versiculos": 5
   },
   {
    "referencia": "Sl 94:12-17",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "O zelo contra a idolatria guarda a aliança, e a igreja se saúda em santidade, guardada do mal.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XVI",
   "sectionId": "westminster-cfw-s16"
  }
 },
 {
  "dia": 112,
  "semana": 16,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 94:18-23",
    "versiculos": 6
   },
   {
    "referencia": "Nm 26:23–27:23",
    "versiculos": 66
   },
   {
    "referencia": "Jo 13:17-38",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Rm 16:13-27",
    "versiculos": 15
   },
   {
    "referencia": "Pv 8:28-32",
    "versiculos": 5
   },
   {
    "referencia": "Sl 95:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "O novo censo prepara a herança, e a graça do Senhor Jesus acompanha o povo santificado.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 75",
   "sectionId": "catecismo-maior-s75"
  }
 },
 {
  "dia": 113,
  "semana": 17,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 102:1-28",
    "versiculos": 28
   },
   {
    "referencia": "Nm 28:1-28",
    "versiculos": 28
   },
   {
    "referencia": "Mc 14:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 1:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 8:33–9:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 95:7–96:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 85,
  "eixo": "As ofertas contínuas marcam o ritmo da aliança, e os eleitos são guardados para uma herança incorruptível.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXVII",
   "sectionId": "westminster-cfw-s27"
  }
 },
 {
  "dia": 114,
  "semana": 17,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 96:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Nm 28:29–31:21",
    "versiculos": 80
   },
   {
    "referencia": "Mc 14:9-18",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 1:11-25",
    "versiculos": 15
   },
   {
    "referencia": "Pv 9:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 96:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Os votos e a guerra contra Midiã chamam a um povo separado, e a palavra viva e permanente regenera os santos.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo V",
   "sectionId": "guanabara-s6"
  }
 },
 {
  "dia": 115,
  "semana": 17,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 97:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Nm 31:22–33:5",
    "versiculos": 80
   },
   {
    "referencia": "Mc 14:19-29",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 2:1-16",
    "versiculos": 16
   },
   {
    "referencia": "Pv 9:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 97:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "As jornadas do deserto são lembradas diante de Deus, e o povo de Deus anuncia as virtudes daquele que o chamou das trevas.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 54",
   "sectionId": "heidelberg-s54"
  }
 },
 {
  "dia": 116,
  "semana": 17,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 98:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Nm 33:6–35:1",
    "versiculos": 81
   },
   {
    "referencia": "Mc 14:30-40",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 2:17–3:7",
    "versiculos": 16
   },
   {
    "referencia": "Pv 9:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 98:7–99:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 125,
  "eixo": "As fronteiras da terra são traçadas pela promessa, e Cristo sofreu por nós, deixando exemplo para seguirmos os seus passos.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 92",
   "sectionId": "breve-catecismo-s92"
  }
 },
 {
  "dia": 117,
  "semana": 17,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 99:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Nm 35:2–36:13; Dt 1:1-34",
    "versiculos": 80
   },
   {
    "referencia": "Mc 14:41-51",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 3:8–4:1",
    "versiculos": 16
   },
   {
    "referencia": "Pv 9:17–10:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 100:1–101:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "As cidades de refúgio guardam a vida até o juízo, e o justo dificilmente se salva, mas é guardado por Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 33",
   "sectionId": "belga-s33"
  }
 },
 {
  "dia": 118,
  "semana": 17,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 101:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Dt 1:35–4:2",
    "versiculos": 80
   },
   {
    "referencia": "Mc 14:52-61",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 4:2-17",
    "versiculos": 16
   },
   {
    "referencia": "Pv 10:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 101:8–102:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 123,
  "eixo": "Moisés recapitula a lei para a nova geração, e o sofrimento por Cristo não é vergonha, mas participação na sua glória.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VII",
   "sectionId": "westminster-cfw-s7"
  }
 },
 {
  "dia": 119,
  "semana": 17,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 102:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Dt 4:3–5:33",
    "versiculos": 80
   },
   {
    "referencia": "Mc 14:62-72",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Pe 4:18–5:14",
    "versiculos": 16
   },
   {
    "referencia": "Pv 10:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 102:12-17",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Os Dez Mandamentos são repetidos ao povo da aliança, e humilhados sob a mão de Deus, os santos descansam no seu cuidado.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 65",
   "sectionId": "heidelberg-s65"
  }
 },
 {
  "dia": 120,
  "semana": 18,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 130:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Dt 6:1–7:15",
    "versiculos": 40
   },
   {
    "referencia": "Jo 14:1-12",
    "versiculos": 12
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 1:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Pv 10:14-18",
    "versiculos": 5
   },
   {
    "referencia": "Sl 102:18-23",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 77,
  "eixo": "O Shemá chama a amar o Senhor de todo o coração, e Cristo é o caminho, a verdade e a vida para os seus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 35",
   "sectionId": "heidelberg-s35"
  }
 },
 {
  "dia": 121,
  "semana": 18,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 102:24–103:1",
    "versiculos": 6
   },
   {
    "referencia": "Dt 7:16–10:14",
    "versiculos": 74
   },
   {
    "referencia": "Jo 14:13-30",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 1:7-15",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:19-23",
    "versiculos": 5
   },
   {
    "referencia": "Sl 103:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A obediência guarda o povo das nações e dos seus ídolos, e o Espírito Santo ensina e lembra as palavras de Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 37",
   "sectionId": "catecismo-maior-s37"
  }
 },
 {
  "dia": 122,
  "semana": 18,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 103:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Dt 10:15–13:1",
    "versiculos": 73
   },
   {
    "referencia": "Jo 14:31–15:16",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 1:16–2:3",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:24-28",
    "versiculos": 5
   },
   {
    "referencia": "Sl 103:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O lugar escolhido por Deus concentra o culto verdadeiro, e a palavra profética confirma a glória do Filho amado.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 14",
   "sectionId": "galicana-s14"
  }
 },
 {
  "dia": 123,
  "semana": 18,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 103:20–104:3",
    "versiculos": 6
   },
   {
    "referencia": "Dt 13:2–16:4",
    "versiculos": 73
   },
   {
    "referencia": "Jo 15:17–16:7",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 2:4-12",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:29–11:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Os falsos profetas são rejeitados e a lei protege o próximo, e os falsos mestres são julgados por Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 36",
   "sectionId": "heidelberg-s36"
  }
 },
 {
  "dia": 124,
  "semana": 18,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 104:10-15",
    "versiculos": 6
   },
   {
    "referencia": "Dt 16:5–19:13",
    "versiculos": 73
   },
   {
    "referencia": "Jo 16:8-24",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 2:13-22",
    "versiculos": 10
   },
   {
    "referencia": "Pv 11:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:16-21",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "As festas e os juízes ordenam a vida da aliança, e o Senhor sabe livrar os piedosos da provação.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 19",
   "sectionId": "belga-s19"
  }
 },
 {
  "dia": 125,
  "semana": 18,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 104:22-27",
    "versiculos": 6
   },
   {
    "referencia": "Dt 19:14–22:23",
    "versiculos": 74
   },
   {
    "referencia": "Jo 16:25–17:9",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 3:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 11:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:28-33",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "O rei, o sacerdote e o profeta são limitados pela lei, e a promessa da vinda de Cristo não falha.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 6",
   "sectionId": "escocesa-s6"
  }
 },
 {
  "dia": 126,
  "semana": 18,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 104:34–105:4",
    "versiculos": 6
   },
   {
    "referencia": "Dt 22:24–25:19",
    "versiculos": 73
   },
   {
    "referencia": "Jo 17:10-26",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "2Pe 3:10-18",
    "versiculos": 9
   },
   {
    "referencia": "Pv 11:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "As leis de guerra e de justiça protegem a vida, e Deus é paciente, não querendo que nenhum pereça.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VIII",
   "sectionId": "westminster-cfw-s8"
  }
 },
 {
  "dia": 127,
  "semana": 19,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 143:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Dt 26:1–27:18",
    "versiculos": 37
   },
   {
    "referencia": "Jo 18:1-16",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:1-4",
    "versiculos": 4
   },
   {
    "referencia": "Pv 11:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 80,
  "eixo": "As primícias confessam que a terra é dom de Deus, e Cristo ora para que os seus sejam guardados do maligno.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo XXXI",
   "sectionId": "artigos-39-s31"
  }
 },
 {
  "dia": 128,
  "semana": 19,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 105:17-22",
    "versiculos": 6
   },
   {
    "referencia": "Dt 27:19–28:59",
    "versiculos": 67
   },
   {
    "referencia": "Jo 18:17-38",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:5-7",
    "versiculos": 3
   },
   {
    "referencia": "Pv 11:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:23-28",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 109,
  "eixo": "As maldições do monte Ebal expõem a desobediência, e Jesus é preso no jardim, entregando-se pela vontade do Pai.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo XVI",
   "sectionId": "guanabara-s17"
  }
 },
 {
  "dia": 129,
  "semana": 19,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 105:29-34",
    "versiculos": 6
   },
   {
    "referencia": "Dt 28:60–31:9",
    "versiculos": 67
   },
   {
    "referencia": "Jo 18:39-40; Mc 15:1-20",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:8-11",
    "versiculos": 4
   },
   {
    "referencia": "Pv 11:27-31",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:35-40",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "As bênçãos e maldições alcançam o exílio, e o Cristo negado por Pedro é confessado diante de Pilatos como Rei.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 16",
   "sectionId": "galicana-s16"
  }
 },
 {
  "dia": 130,
  "semana": 19,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 105:41–106:1",
    "versiculos": 6
   },
   {
    "referencia": "Dt 31:10–32:46",
    "versiculos": 67
   },
   {
    "referencia": "Mc 15:21-42",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Pv 12:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 109,
  "eixo": "O cântico de Moisés testemunha contra o povo rebelde, e o crucificado é entregue para ser morto por nós.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 39",
   "sectionId": "heidelberg-s39"
  }
 },
 {
  "dia": 131,
  "semana": 19,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 106:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Dt 32:47–34:12; Lm 1:1-20",
    "versiculos": 67
   },
   {
    "referencia": "Mc 15:43-47; Jo 19:1-18",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:15-18",
    "versiculos": 4
   },
   {
    "referencia": "Pv 12:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Moisés abençoa as tribos e morre fora da terra, e a cidade desolada chora sobre as suas ruínas.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 21",
   "sectionId": "belga-s21"
  }
 },
 {
  "dia": 132,
  "semana": 19,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 106:20-25",
    "versiculos": 6
   },
   {
    "referencia": "Lm 1:21–3:43",
    "versiculos": 67
   },
   {
    "referencia": "Jo 19:19-40",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:19-21",
    "versiculos": 3
   },
   {
    "referencia": "Pv 12:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:26-31",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 109,
  "eixo": "Lamentações chora sobre Jerusalém e espera no Senhor, e o corpo de Jesus é sepultado com honra e temor.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 44",
   "sectionId": "catecismo-maior-s44"
  }
 },
 {
  "dia": 133,
  "semana": 19,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 106:32-37",
    "versiculos": 6
   },
   {
    "referencia": "Lm 3:44–5:22",
    "versiculos": 67
   },
   {
    "referencia": "Jo 19:41-42; Mc 16:1-20",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Jd 1:22-25",
    "versiculos": 4
   },
   {
    "referencia": "Pv 12:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:38-43",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "O choro de Sião termina em oração de restauração, e a fé uma vez entregue aos santos guarda a igreja na vigília da Páscoa.",
  "trechoConfessional": {
   "referencia": "FRM, III. A pessoa e a obra de Cristo — 4. O Filho encarnado de Deus foi perfeitamente capaz de nos reconciliar com seu Pai",
   "sectionId": "frm-s18"
  }
 },
 {
  "dia": 134,
  "semana": 20,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 106:44–107:1",
    "versiculos": 6
   },
   {
    "referencia": "Js 1:1–2:15",
    "versiculos": 33
   },
   {
    "referencia": "Jo 20:1-5",
    "versiculos": 5
   }
  ],
  "noite": [
   {
    "referencia": "At 1:1-17",
    "versiculos": 17
   },
   {
    "referencia": "Pv 12:21-25",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 72,
  "eixo": "Josué recebe a promessa da terra com a presença de Deus, e o Cristo ressurreto envia os discípulos com o Espírito e a paz.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 10",
   "sectionId": "escocesa-s10"
  }
 },
 {
  "dia": 135,
  "semana": 20,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 107:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Js 2:16–5:3",
    "versiculos": 53
   },
   {
    "referencia": "Jo 20:6-14",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 1:18–2:18",
    "versiculos": 27
   },
   {
    "referencia": "Pv 12:26–13:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A travessia do Jordão mostra que Deus abre caminho para o seu povo, e a igreja nascente vive da ressurreição pregada com ousadia.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo IV",
   "sectionId": "artigos-39-s4"
  }
 },
 {
  "dia": 136,
  "semana": 20,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 107:20-25",
    "versiculos": 6
   },
   {
    "referencia": "Js 5:4–7:14",
    "versiculos": 53
   },
   {
    "referencia": "Jo 20:15-22",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "At 2:19-44",
    "versiculos": 26
   },
   {
    "referencia": "Pv 13:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:26-31",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 104,
  "eixo": "Jericó cai sem força humana, e os apóstolos curam e anunciam em nome de Jesus ressurreto.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 45",
   "sectionId": "heidelberg-s45"
  }
 },
 {
  "dia": 137,
  "semana": 20,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 107:32-37",
    "versiculos": 6
   },
   {
    "referencia": "Js 7:15–9:6",
    "versiculos": 53
   },
   {
    "referencia": "Jo 20:23-31",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 2:45–3:24",
    "versiculos": 27
   },
   {
    "referencia": "Pv 13:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:38-43",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A infidelidade de Acã é julgada no meio do povo, e a igreja é purificada para testemunhar a vida nova.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 28",
   "sectionId": "breve-catecismo-s28"
  }
 },
 {
  "dia": 138,
  "semana": 20,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 108:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Js 9:7–10:32",
    "versiculos": 53
   },
   {
    "referencia": "Jo 21:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "At 3:25–4:25",
    "versiculos": 27
   },
   {
    "referencia": "Pv 13:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 108:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "Josué renova a aliança e reparte a herança, e a comunidade reparte os bens em comunhão.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 17",
   "sectionId": "galicana-s17"
  }
 },
 {
  "dia": 139,
  "semana": 20,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 108:13–109:5",
    "versiculos": 6
   },
   {
    "referencia": "Js 10:33–12:19",
    "versiculos": 53
   },
   {
    "referencia": "Jo 21:9-17",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 4:26–5:15",
    "versiculos": 27
   },
   {
    "referencia": "Pv 13:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 109:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "Os reis da terra são vencidos diante de Josué, e Pedro anuncia que não há salvação em nenhum outro nome.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 52",
   "sectionId": "catecismo-maior-s52"
  }
 },
 {
  "dia": 140,
  "semana": 20,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 109:12-17",
    "versiculos": 6
   },
   {
    "referencia": "Js 12:20–14:15",
    "versiculos": 53
   },
   {
    "referencia": "Jo 21:18-25",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "At 5:16-42",
    "versiculos": 27
   },
   {
    "referencia": "Pv 13:23–14:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 109:18-23",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "A herança começa a ser repartida na terra prometida, e os discípulos descansam na certeza de que Cristo vive.",
  "trechoConfessional": {
   "referencia": "FRM, III. A pessoa e a obra de Cristo — 5. A natureza da ressurreição do corpo de Cristo",
   "sectionId": "frm-s19"
  }
 },
 {
  "dia": 141,
  "semana": 21,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 109:24-27",
    "versiculos": 4
   },
   {
    "referencia": "Js 15:1-42",
    "versiculos": 42
   },
   {
    "referencia": "Lc 24:1-9",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 6:1–7:4",
    "versiculos": 19
   },
   {
    "referencia": "Pv 14:3-5",
    "versiculos": 3
   },
   {
    "referencia": "Sl 109:28-31",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 81,
  "eixo": "A herança é repartida por sorteio sob a mão de Deus, e Estêvão vê o céu aberto e o Filho do Homem em pé.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 70",
   "sectionId": "catecismo-maior-s70"
  }
 },
 {
  "dia": 142,
  "semana": 21,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 110:1-4",
    "versiculos": 4
   },
   {
    "referencia": "Js 15:43–18:20",
    "versiculos": 69
   },
   {
    "referencia": "Lc 24:10-23",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "At 7:5-35",
    "versiculos": 31
   },
   {
    "referencia": "Pv 14:6-8",
    "versiculos": 3
   },
   {
    "referencia": "Sl 110:5–111:1",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "As tribos recebem a sua porção e Josué se despede exortando à fidelidade, e a igreja é dispersa pregando a palavra.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XI",
   "sectionId": "westminster-cfw-s11"
  }
 },
 {
  "dia": 143,
  "semana": 21,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 111:2-5",
    "versiculos": 4
   },
   {
    "referencia": "Js 18:21–20:9",
    "versiculos": 68
   },
   {
    "referencia": "Lc 24:24-38",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "At 7:36–8:7",
    "versiculos": 32
   },
   {
    "referencia": "Pv 14:9-11",
    "versiculos": 3
   },
   {
    "referencia": "Sl 111:6-9",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 126,
  "eixo": "A geração seguinte se afasta do Senhor, e Saulo é convertido para ser instrumento escolhido.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXII",
   "sectionId": "westminster-cfw-s32"
  }
 },
 {
  "dia": 144,
  "semana": 21,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 111:10–112:3",
    "versiculos": 4
   },
   {
    "referencia": "Js 21:1–22:23",
    "versiculos": 68
   },
   {
    "referencia": "Lc 24:39-52",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "At 8:8-38",
    "versiculos": 31
   },
   {
    "referencia": "Pv 14:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Sl 112:4-7",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Os juízes são levantados em meio à opressão, e Pedro anuncia Cristo aos gentios na casa de Cornélio.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 60",
   "sectionId": "heidelberg-s60"
  }
 },
 {
  "dia": 145,
  "semana": 21,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 112:8–113:1",
    "versiculos": 4
   },
   {
    "referencia": "Js 22:24–24:33; Jz 1:1-8",
    "versiculos": 68
   },
   {
    "referencia": "Lc 24:53; Jo 10:1-13",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "At 8:39–9:29",
    "versiculos": 31
   },
   {
    "referencia": "Pv 14:15-17",
    "versiculos": 3
   },
   {
    "referencia": "Sl 113:2-5",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A promessa se cumpre apesar da infidelidade do povo, e o Espírito cai sobre os que ouvem a palavra.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 22",
   "sectionId": "belga-s22"
  }
 },
 {
  "dia": 146,
  "semana": 21,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 113:6-9",
    "versiculos": 4
   },
   {
    "referencia": "Jz 1:9–3:18",
    "versiculos": 69
   },
   {
    "referencia": "Jo 10:14-28",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "At 9:30–10:17",
    "versiculos": 31
   },
   {
    "referencia": "Pv 14:18-20",
    "versiculos": 3
   },
   {
    "referencia": "Sl 114:1-4",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 126,
  "eixo": "O povo clama e Deus levanta libertadores, e a igreja ora e é fortalecida para testemunhar.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 73",
   "sectionId": "catecismo-maior-s73"
  }
 },
 {
  "dia": 147,
  "semana": 21,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 114:5-8",
    "versiculos": 4
   },
   {
    "referencia": "Jz 3:19–5:31",
    "versiculos": 68
   },
   {
    "referencia": "Jo 10:29-42",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "At 10:18-48",
    "versiculos": 31
   },
   {
    "referencia": "Pv 14:21-23",
    "versiculos": 3
   },
   {
    "referencia": "Sl 115:1-4",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A herança aponta para um descanso maior, e o bom Pastor dá a vida pelas ovelhas justificadas pela fé.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 38",
   "sectionId": "breve-catecismo-s38"
  }
 },
 {
  "dia": 148,
  "semana": 22,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 115:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Jz 6:1–7:4",
    "versiculos": 44
   },
   {
    "referencia": "Jo 14:1-5",
    "versiculos": 5
   }
  ],
  "noite": [
   {
    "referencia": "At 11:1-16",
    "versiculos": 16
   },
   {
    "referencia": "Pv 14:24-28",
    "versiculos": 5
   },
   {
    "referencia": "Sl 115:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 82,
  "eixo": "Gideão é chamado na fraqueza e Deus reduz o exército, e a fé salvadora descansa só na graça de Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIV",
   "sectionId": "westminster-cfw-s14"
  }
 },
 {
  "dia": 149,
  "semana": 22,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 115:17–116:4",
    "versiculos": 6
   },
   {
    "referencia": "Jz 7:5–9:16",
    "versiculos": 72
   },
   {
    "referencia": "Jo 14:6-14",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 11:17–12:13",
    "versiculos": 27
   },
   {
    "referencia": "Pv 14:29-33",
    "versiculos": 5
   },
   {
    "referencia": "Sl 116:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 125,
  "eixo": "O Senhor entrega os midianitas sem espada humana, e os gentios recebem o Espírito como os judeus.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIII",
   "sectionId": "westminster-cfw-s13"
  }
 },
 {
  "dia": 150,
  "semana": 22,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 116:11-16",
    "versiculos": 6
   },
   {
    "referencia": "Jz 9:17–11:12",
    "versiculos": 71
   },
   {
    "referencia": "Jo 14:15-23",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 12:14–13:15",
    "versiculos": 27
   },
   {
    "referencia": "Pv 14:34–15:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 116:17–118:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A idolatria de Gideão e a violência de Abimeleque mostram o coração humano, e a igreja discerne a obra de Deus entre os gentios.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 64",
   "sectionId": "heidelberg-s64"
  }
 },
 {
  "dia": 151,
  "semana": 22,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 118:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Jz 11:13–14:4",
    "versiculos": 72
   },
   {
    "referencia": "Jo 14:24–15:1",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 13:16-41",
    "versiculos": 26
   },
   {
    "referencia": "Pv 15:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 118:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Jefté e Sansão mostram força e queda, e o concílio de Jerusalém guarda a liberdade da fé.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 35",
   "sectionId": "breve-catecismo-s35"
  }
 },
 {
  "dia": 152,
  "semana": 22,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 118:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Jz 14:5–17:4",
    "versiculos": 71
   },
   {
    "referencia": "Jo 15:2-9",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "At 13:42–14:16",
    "versiculos": 27
   },
   {
    "referencia": "Pv 15:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 118:20-25",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 123,
  "eixo": "O Espírito age em homens falhos sem aprovar o pecado, e Paulo e Barnabé anunciam a porta da fé aos gentios.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 24",
   "sectionId": "belga-s24"
  }
 },
 {
  "dia": 153,
  "semana": 22,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 118:26–119:2",
    "versiculos": 6
   },
   {
    "referencia": "Jz 17:5–20:2",
    "versiculos": 72
   },
   {
    "referencia": "Jo 15:10-18",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 14:17–15:14",
    "versiculos": 26
   },
   {
    "referencia": "Pv 15:14-18",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "O povo faz o que parece bem aos seus olhos, e a santificação ordena a vida comum dos crentes.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 77",
   "sectionId": "catecismo-maior-s77"
  }
 },
 {
  "dia": 154,
  "semana": 22,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 119:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Jz 20:3–21:25",
    "versiculos": 71
   },
   {
    "referencia": "Jo 15:19-27",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 15:15-41",
    "versiculos": 27
   },
   {
    "referencia": "Pv 15:19-23",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:15-20",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A falta de rei em Israel clama por governo justo, e Cristo promete o Consolador aos que o amam.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XVI",
   "sectionId": "westminster-cfw-s16"
  }
 },
 {
  "dia": 155,
  "semana": 23,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 119:21-26",
    "versiculos": 6
   },
   {
    "referencia": "Is 40:1-31",
    "versiculos": 31
   },
   {
    "referencia": "Jo 16:1-6",
    "versiculos": 6
   }
  ],
  "noite": [
   {
    "referencia": "At 16:1-17",
    "versiculos": 17
   },
   {
    "referencia": "Pv 15:24-28",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:27-32",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 71,
  "eixo": "O consolo de Isaías anuncia o Deus que vem com poder e ternura, e Paulo planta igrejas entre as nações.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 27",
   "sectionId": "belga-s27"
  }
 },
 {
  "dia": 156,
  "semana": 23,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 119:33-38",
    "versiculos": 6
   },
   {
    "referencia": "Is 41:1–42:21",
    "versiculos": 50
   },
   {
    "referencia": "Jo 16:7-14",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "At 16:18–17:4",
    "versiculos": 27
   },
   {
    "referencia": "Pv 15:29-33",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:39-44",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 102,
  "eixo": "A palavra de Deus permanece para sempre, e a igreja é edificada pela pregação em meio a oposição.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo IX",
   "sectionId": "guanabara-s10"
  }
 },
 {
  "dia": 157,
  "semana": 23,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 119:45-50",
    "versiculos": 6
   },
   {
    "referencia": "Is 42:22–44:19",
    "versiculos": 51
   },
   {
    "referencia": "Jo 16:15-23",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 17:5-32",
    "versiculos": 28
   },
   {
    "referencia": "Pv 16:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:51-56",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "Os ídolos são nada diante do Criador, e os discípulos fogem da idolatria para servir ao Deus vivo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXV",
   "sectionId": "westminster-cfw-s25"
  }
 },
 {
  "dia": 158,
  "semana": 23,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 119:57-62",
    "versiculos": 6
   },
   {
    "referencia": "Is 44:20–47:3",
    "versiculos": 50
   },
   {
    "referencia": "Jo 16:24-32",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 17:33–18:25",
    "versiculos": 27
   },
   {
    "referencia": "Pv 16:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:63-68",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "O Servo do Senhor carrega as dores do povo, e a igreja sofre e canta na prisão confiando em Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 159,
  "semana": 23,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 119:69-74",
    "versiculos": 6
   },
   {
    "referencia": "Is 47:4–49:16",
    "versiculos": 50
   },
   {
    "referencia": "Jo 16:33–17:8",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 18:26–19:24",
    "versiculos": 27
   },
   {
    "referencia": "Pv 16:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:75-80",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "A salvação chega aos confins da terra, e os bereanos examinam as Escrituras todos os dias.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 28",
   "sectionId": "belga-s28"
  }
 },
 {
  "dia": 160,
  "semana": 23,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 119:81-86",
    "versiculos": 6
   },
   {
    "referencia": "Is 49:17–52:7",
    "versiculos": 51
   },
   {
    "referencia": "Jo 17:9-17",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 19:25–20:11",
    "versiculos": 28
   },
   {
    "referencia": "Pv 16:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:87-92",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "Sião é chamada a despertar e vestir-se de força, e os anciãos são exortados a apascentar o rebanho de Deus.",
  "trechoConfessional": {
   "referencia": "FRM, VIII. A Igreja — 3. A adoração a Deus",
   "sectionId": "frm-s52"
  }
 },
 {
  "dia": 161,
  "semana": 23,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 119:93-98",
    "versiculos": 6
   },
   {
    "referencia": "Is 52:8–55:13",
    "versiculos": 50
   },
   {
    "referencia": "Jo 17:18-26",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "At 20:12-38",
    "versiculos": 27
   },
   {
    "referencia": "Pv 16:21-25",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:99-104",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "O convite gratuito da graça chama os sedentos, e Cristo ora para que os seus sejam um.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXVI",
   "sectionId": "westminster-cfw-s26"
  }
 },
 {
  "dia": 162,
  "semana": 24,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 119:105-110",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 1:1–2:5",
    "versiculos": 33
   },
   {
    "referencia": "Mt 5:1-10",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "At 21:1-15",
    "versiculos": 15
   },
   {
    "referencia": "Pv 16:26-30",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:111-116",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 75,
  "eixo": "Ana ora e Samuel é consagrado ao Senhor, e Paulo testemunha de Cristo diante de reis e governadores.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 55",
   "sectionId": "catecismo-maior-s55"
  }
 },
 {
  "dia": 163,
  "semana": 24,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 119:117-122",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 2:6–3:21",
    "versiculos": 52
   },
   {
    "referencia": "Mt 5:11-27",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 21:16-39",
    "versiculos": 24
   },
   {
    "referencia": "Pv 16:31–17:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:123-128",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "A arca é capturada e Deus julga os ídolos, e a intercessão de Cristo sustenta o apóstolo preso.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 11",
   "sectionId": "escocesa-s11"
  }
 },
 {
  "dia": 164,
  "semana": 24,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 119:129-134",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 4:1–6:19",
    "versiculos": 53
   },
   {
    "referencia": "Mt 5:28-44",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 21:40–22:23",
    "versiculos": 24
   },
   {
    "referencia": "Pv 17:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:135-140",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Israel pede um rei como as nações, e o reino dos céus abençoa os pobres de espírito.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 49",
   "sectionId": "heidelberg-s49"
  }
 },
 {
  "dia": 165,
  "semana": 24,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 119:141-146",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 6:20–9:11",
    "versiculos": 52
   },
   {
    "referencia": "Mt 5:45–6:13",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 22:24–23:17",
    "versiculos": 24
   },
   {
    "referencia": "Pv 17:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:147-152",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "Saul é ungido e depois rejeitado por desobediência, e Cristo ensina a orar ao Pai que vê em secreto.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 50",
   "sectionId": "heidelberg-s50"
  }
 },
 {
  "dia": 166,
  "semana": 24,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 119:153-158",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 9:12–11:10",
    "versiculos": 53
   },
   {
    "referencia": "Mt 6:14-29",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "At 23:18–24:6",
    "versiculos": 24
   },
   {
    "referencia": "Pv 17:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:159-164",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "Davi é escolhido segundo o coração de Deus, e Paulo apela para César sem perder a esperança da ressurreição.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 54",
   "sectionId": "catecismo-maior-s54"
  }
 },
 {
  "dia": 167,
  "semana": 24,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 119:165-170",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 11:11–13:22",
    "versiculos": 52
   },
   {
    "referencia": "Mt 6:30–7:12",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 24:7–25:3",
    "versiculos": 24
   },
   {
    "referencia": "Pv 17:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 119:171-176",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "A vitória sobre Golias mostra que a batalha é do Senhor, e os discípulos são sal da terra e luz do mundo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 26",
   "sectionId": "belga-s26"
  }
 },
 {
  "dia": 168,
  "semana": 24,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 120:1-6",
    "versiculos": 6
   },
   {
    "referencia": "1Sm 13:23–14:52",
    "versiculos": 53
   },
   {
    "referencia": "Mt 7:13-29",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 25:4-27",
    "versiculos": 24
   },
   {
    "referencia": "Pv 17:23-27",
    "versiculos": 5
   },
   {
    "referencia": "Sl 120:7–121:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 111,
  "eixo": "O povo descansa sob o cuidado do Rei exaltado, e Cristo intercede pelos seus junto ao Pai.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 13",
   "sectionId": "galicana-s13"
  }
 },
 {
  "dia": 169,
  "semana": 25,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 121:6–122:1",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 15:1–16:8",
    "versiculos": 43
   },
   {
    "referencia": "Mt 8:1-11",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "At 26:1-16",
    "versiculos": 16
   },
   {
    "referencia": "Pv 17:28–18:2",
    "versiculos": 3
   },
   {
    "referencia": "Sl 122:2-5",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 81,
  "eixo": "Saul persegue Davi e a promessa é provada, e Paulo anuncia a ressurreição diante dos poderosos.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 75",
   "sectionId": "heidelberg-s75"
  }
 },
 {
  "dia": 170,
  "semana": 25,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 122:6-9",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 16:9–17:55",
    "versiculos": 70
   },
   {
    "referencia": "Mt 8:12-28",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 26:17–27:10",
    "versiculos": 26
   },
   {
    "referencia": "Pv 18:3-5",
    "versiculos": 3
   },
   {
    "referencia": "Sl 123:1-4",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Davi poupa Saul e espera no Senhor, e a luz do evangelho se confessa andando na luz.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 69",
   "sectionId": "heidelberg-s69"
  }
 },
 {
  "dia": 171,
  "semana": 25,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 124:1-4",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 17:56–20:13",
    "versiculos": 70
   },
   {
    "referencia": "Mt 8:29–9:11",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 27:11-35",
    "versiculos": 25
   },
   {
    "referencia": "Pv 18:6-8",
    "versiculos": 3
   },
   {
    "referencia": "Sl 124:5-8",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "A morte de Samuel e a queda de Saul mostram o fim da desobediência, e quem confessa os pecados é purificado pelo sangue de Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 35",
   "sectionId": "belga-s35"
  }
 },
 {
  "dia": 172,
  "semana": 25,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 125:1-4",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 20:14–23:2",
    "versiculos": 70
   },
   {
    "referencia": "Mt 9:12-28",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "At 27:36–28:17",
    "versiculos": 26
   },
   {
    "referencia": "Pv 18:9-11",
    "versiculos": 3
   },
   {
    "referencia": "Sl 125:5–126:3",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Jônatas ama Davi em aliança, e os sacramentos selam a promessa aos que creem.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 93",
   "sectionId": "breve-catecismo-s93"
  }
 },
 {
  "dia": 173,
  "semana": 25,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 126:4–127:1",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 23:3–25:21",
    "versiculos": 70
   },
   {
    "referencia": "Mt 9:29–10:8",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "At 28:18-31; 1Jo 1:1–2:2",
    "versiculos": 26
   },
   {
    "referencia": "Pv 18:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Sl 127:2-5",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Davi chora e consulta ao Senhor nas crises, e Cristo cura e envia os discípulos com autoridade.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXIX",
   "sectionId": "westminster-cfw-s29"
  }
 },
 {
  "dia": 174,
  "semana": 25,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 128:1-4",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 25:22–28:10",
    "versiculos": 70
   },
   {
    "referencia": "Mt 10:9-25",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 2:3-27",
    "versiculos": 25
   },
   {
    "referencia": "Pv 18:15-17",
    "versiculos": 3
   },
   {
    "referencia": "Sl 128:5–129:2",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "A promessa feita a Davi atravessa a perseguição, e o amor a Deus se prova guardando os seus mandamentos.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 34",
   "sectionId": "belga-s34"
  }
 },
 {
  "dia": 175,
  "semana": 25,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 129:3-6",
    "versiculos": 4
   },
   {
    "referencia": "1Sm 28:11–31:13",
    "versiculos": 70
   },
   {
    "referencia": "Mt 10:26-42",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 2:28–3:24",
    "versiculos": 26
   },
   {
    "referencia": "Pv 18:18-20",
    "versiculos": 3
   },
   {
    "referencia": "Sl 129:7–130:2",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "O reino é guardado pela mão de Deus, e os discípulos descansam sob o selo da promessa.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 161",
   "sectionId": "catecismo-maior-s161"
  }
 },
 {
  "dia": 176,
  "semana": 26,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 130:3-8",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 1:1–2:7",
    "versiculos": 34
   },
   {
    "referencia": "Lc 10:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 4:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 18:21–19:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 131:1–132:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 73,
  "eixo": "Davi chora Saul e Jônatas e é ungido rei, e o amor de Deus se prova no envio do seu Filho.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 51",
   "sectionId": "heidelberg-s51"
  }
 },
 {
  "dia": 177,
  "semana": 26,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 132:4-9",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 2:8–3:31",
    "versiculos": 56
   },
   {
    "referencia": "Lc 10:16-38",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 4:8-17",
    "versiculos": 10
   },
   {
    "referencia": "Pv 19:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 132:10-15",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A arca sobe a Jerusalém com alegria, e quem ama a Deus ama também o irmão.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 46",
   "sectionId": "heidelberg-s46"
  }
 },
 {
  "dia": 178,
  "semana": 26,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 132:16–133:3",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 3:32–6:10",
    "versiculos": 55
   },
   {
    "referencia": "Lc 10:39–11:19",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 4:18–5:7",
    "versiculos": 11
   },
   {
    "referencia": "Pv 19:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 134:1–135:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A promessa da casa de Davi é anunciada por Natã, e a verdade e o amor guardam a igreja dos enganadores.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 47",
   "sectionId": "heidelberg-s47"
  }
 },
 {
  "dia": 179,
  "semana": 26,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 135:4-9",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 6:11–8:14",
    "versiculos": 56
   },
   {
    "referencia": "Lc 11:20-43",
    "versiculos": 24
   },
   {
    "referencia": "At 1:9-11 festivo",
    "versiculos": 3
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 5:8-17",
    "versiculos": 10
   },
   {
    "referencia": "Pv 19:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 135:10-15",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "O pecado de Davi é confrontado e perdoado, e Cristo envia os setenta com alegria e autoridade.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 56",
   "sectionId": "catecismo-maior-s56"
  }
 },
 {
  "dia": 180,
  "semana": 26,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 135:16-21",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 8:15–11:19",
    "versiculos": 55
   },
   {
    "referencia": "Lc 11:44–12:12",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "1Jo 5:18-21; 2Jo 1:1-7",
    "versiculos": 11
   },
   {
    "referencia": "Pv 19:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 136:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "A ascensão de Cristo garante um Advogado no céu, e os discípulos aprendem a orar e a confiar no Pai.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 48",
   "sectionId": "heidelberg-s48"
  }
 },
 {
  "dia": 181,
  "semana": 26,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 136:7-12",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 11:20–13:17",
    "versiculos": 56
   },
   {
    "referencia": "Lc 12:13-36",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Jo 1:8-13; 3Jo 1:1-4",
    "versiculos": 10
   },
   {
    "referencia": "Pv 19:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 136:13-18",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 107,
  "eixo": "Absalão se rebela e o reino é provado, e a hospitalidade e a verdade fortalecem a comunhão dos santos.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 3. A segunda vinda de Cristo",
   "sectionId": "frm-s73"
  }
 },
 {
  "dia": 182,
  "semana": 26,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 136:19-24",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 13:18–14:33",
    "versiculos": 55
   },
   {
    "referencia": "Lc 12:37-59",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "3Jo 1:5-15",
    "versiculos": 11
   },
   {
    "referencia": "Pv 19:27–20:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 136:25–137:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "Davi descansa na misericórdia de Deus, e a vida nova em Cristo é guardada pelo Espírito.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 29",
   "sectionId": "breve-catecismo-s29"
  }
 },
 {
  "dia": 183,
  "semana": 27,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 137:5–138:1",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 15:1–16:9",
    "versiculos": 46
   },
   {
    "referencia": "Jo 14:1-9",
    "versiculos": 9
   },
   {
    "referencia": "At 2:1-13 festivo",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Fp 1:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 20:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 138:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 95,
  "eixo": "A rebelião de Absalão é vencida e Davi volta a Jerusalém, e o Espírito derramado faz a igreja testemunhar com alegria.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 12",
   "sectionId": "escocesa-s12"
  }
 },
 {
  "dia": 184,
  "semana": 27,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 138:8–139:5",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 16:10–18:31",
    "versiculos": 74
   },
   {
    "referencia": "Jo 14:10-22",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Fp 1:11-25",
    "versiculos": 15
   },
   {
    "referencia": "Pv 20:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 139:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "Davi conta o povo e se arrepende, e Paulo se alegra no Senhor em meio à prisão.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo V",
   "sectionId": "artigos-39-s5"
  }
 },
 {
  "dia": 185,
  "semana": 27,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 139:12-17",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 18:32–21:3",
    "versiculos": 74
   },
   {
    "referencia": "Jo 14:23–15:5",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Fp 1:26–2:11",
    "versiculos": 16
   },
   {
    "referencia": "Pv 20:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 139:18-23",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "Salomão pede sabedoria para governar o povo de Deus, e a paz de Deus guarda coração e mente em Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 11",
   "sectionId": "belga-s11"
  }
 },
 {
  "dia": 186,
  "semana": 27,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 139:24–140:5",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 21:4–23:3",
    "versiculos": 73
   },
   {
    "referencia": "Jo 15:6-19",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Fp 2:12-27",
    "versiculos": 16
   },
   {
    "referencia": "Pv 20:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 140:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "A sabedoria de Salomão atrai as nações, e Cristo promete o Espírito da verdade aos discípulos.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 30",
   "sectionId": "breve-catecismo-s30"
  }
 },
 {
  "dia": 187,
  "semana": 27,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 140:12–141:4",
    "versiculos": 6
   },
   {
    "referencia": "2Sm 23:4–24:25; 1Rs 1:1-13",
    "versiculos": 74
   },
   {
    "referencia": "Jo 15:20–16:6",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Fp 2:28–3:13",
    "versiculos": 16
   },
   {
    "referencia": "Pv 20:23-27",
    "versiculos": 5
   },
   {
    "referencia": "Sl 141:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "O reino se firma sob a promessa feita a Davi, e os crentes prosseguem para o alvo da vocação celestial.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 53",
   "sectionId": "heidelberg-s53"
  }
 },
 {
  "dia": 188,
  "semana": 27,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 142:1-6",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 1:14–2:34",
    "versiculos": 74
   },
   {
    "referencia": "Jo 16:7-19",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Fp 3:14–4:7",
    "versiculos": 15
   },
   {
    "referencia": "Pv 20:28–21:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 142:7–143:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "A igreja vive pela fé como obra do Espírito, e o Consolador convence o mundo do pecado e da justiça.",
  "trechoConfessional": {
   "referencia": "FRM, IV. A pessoa e a obra do Espírito Santo — 3. O envio do Espírito Santo em Pentecostes",
   "sectionId": "frm-s22"
  }
 },
 {
  "dia": 189,
  "semana": 27,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 143:6-11",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 2:35–4:34",
    "versiculos": 74
   },
   {
    "referencia": "Jo 16:20-33",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Fp 4:8-23",
    "versiculos": 16
   },
   {
    "referencia": "Pv 21:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 143:12–144:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 121,
  "eixo": "O povo descansa sob o rei sábio, e a cidadania dos crentes está nos céus, de onde esperam o Salvador.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 54",
   "sectionId": "heidelberg-s54"
  }
 },
 {
  "dia": 190,
  "semana": 28,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 144:6-11",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 5:1–6:30",
    "versiculos": 48
   },
   {
    "referencia": "Mt 28:1-5",
    "versiculos": 5
   }
  ],
  "noite": [
   {
    "referencia": "Cl 1:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 21:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 144:12–145:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Salomão edifica o templo para o nome do Senhor, e Cristo é a imagem do Deus invisível e cabeça da igreja.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo I",
   "sectionId": "artigos-39-s1"
  }
 },
 {
  "dia": 191,
  "semana": 28,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 145:3-8",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 6:31–8:18",
    "versiculos": 77
   },
   {
    "referencia": "Mt 28:6-14",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Cl 1:10-23",
    "versiculos": 14
   },
   {
    "referencia": "Pv 21:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 145:9-14",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "A glória do Senhor enche a casa, e em Cristo habita corporalmente toda a plenitude da divindade.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 24",
   "sectionId": "heidelberg-s24"
  }
 },
 {
  "dia": 192,
  "semana": 28,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 145:15-20",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 8:19–9:28",
    "versiculos": 76
   },
   {
    "referencia": "Mt 28:15-20; Jo 3:1-2",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Cl 1:24–2:9",
    "versiculos": 15
   },
   {
    "referencia": "Pv 21:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 145:21–146:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "Salomão ora pela nação e pelos estrangeiros, e os crentes são ressuscitados com Cristo para buscar as coisas do alto.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 6",
   "sectionId": "breve-catecismo-s6"
  }
 },
 {
  "dia": 193,
  "semana": 28,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 146:6–147:1",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 10:1–12:5",
    "versiculos": 77
   },
   {
    "referencia": "Jo 3:3-11",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Cl 2:10-23",
    "versiculos": 14
   },
   {
    "referencia": "Pv 21:23-27",
    "versiculos": 5
   },
   {
    "referencia": "Sl 147:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "A rainha de Sabá vê a sabedoria e louva a Deus, e a vida nova se reveste de compaixão e perdão.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 25",
   "sectionId": "heidelberg-s25"
  }
 },
 {
  "dia": 194,
  "semana": 28,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 147:8-13",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 12:6–14:15",
    "versiculos": 77
   },
   {
    "referencia": "Jo 3:12-19",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Cl 3:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Pv 21:28–22:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 147:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O coração de Salomão se desvia e o reino se divide, e a palavra de Cristo habita ricamente na igreja.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo II",
   "sectionId": "westminster-cfw-s2"
  }
 },
 {
  "dia": 195,
  "semana": 28,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 147:20–148:5",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 14:16–16:27",
    "versiculos": 77
   },
   {
    "referencia": "Jo 3:20-28",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Cl 3:15–4:4",
    "versiculos": 15
   },
   {
    "referencia": "Pv 22:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 148:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "Os reis se sucedem em idolatria e juízo, e quem nasce de novo pelo Espírito vê o reino de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Tetrapolitana, Capítulo II",
   "sectionId": "tetrapolitana-s3"
  }
 },
 {
  "dia": 196,
  "semana": 28,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 148:12–149:3",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 16:28–18:46",
    "versiculos": 77
   },
   {
    "referencia": "Jo 3:29-36",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Cl 4:5-18",
    "versiculos": 14
   },
   {
    "referencia": "Pv 22:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 149:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "Elias confronta a idolatria no Carmelo e o Senhor é Deus, e a igreja descansa batizada em nome do Pai, do Filho e do Espírito Santo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 8",
   "sectionId": "belga-s8"
  }
 },
 {
  "dia": 197,
  "semana": 29,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 150:1-6",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 19:1–20:22",
    "versiculos": 43
   },
   {
    "referencia": "Mt 11:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 1:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Pv 22:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 1:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Elias ouve a voz de Deus e é sustentado pela palavra, e a igreja guarda a sã doutrina recebida.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo VI",
   "sectionId": "artigos-39-s6"
  }
 },
 {
  "dia": 198,
  "semana": 29,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 2:1-6",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 20:23–22:17",
    "versiculos": 67
   },
   {
    "referencia": "Mt 11:15–12:5",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 1:6-13",
    "versiculos": 8
   },
   {
    "referencia": "Pv 22:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 2:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "A palavra profética julga reis e consola o remanescente, e o evangelho é confiado a homens fiéis.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 1",
   "sectionId": "helvetica-s1"
  }
 },
 {
  "dia": 199,
  "semana": 29,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 3:1-6",
    "versiculos": 6
   },
   {
    "referencia": "1Rs 22:18-54; 2Rs 1:1–2:12",
    "versiculos": 67
   },
   {
    "referencia": "Mt 12:6-26",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 1:14–2:1",
    "versiculos": 8
   },
   {
    "referencia": "Pv 22:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 3:7–4:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Eliseu recebe o manto e a palavra continua, e Cristo revela o Pai aos pequeninos.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 4",
   "sectionId": "galicana-s4"
  }
 },
 {
  "dia": 200,
  "semana": 29,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 4:5–5:2",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 2:13–4:27",
    "versiculos": 67
   },
   {
    "referencia": "Mt 12:27-47",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 2:2-9",
    "versiculos": 8
   },
   {
    "referencia": "Pv 22:27–23:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 5:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "A idolatria de Acabe é confrontada pela palavra, e a oração e a ordem da igreja nascem da Escritura.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 2",
   "sectionId": "breve-catecismo-s2"
  }
 },
 {
  "dia": 201,
  "semana": 29,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 5:9–6:2",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 4:28–6:23",
    "versiculos": 67
   },
   {
    "referencia": "Mt 12:48–13:18",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 2:10–3:2",
    "versiculos": 8
   },
   {
    "referencia": "Pv 23:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 6:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Os milagres de Eliseu mostram a palavra que dá vida, e Jesus chama os cansados ao descanso.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo I",
   "sectionId": "westminster-cfw-s1"
  }
 },
 {
  "dia": 202,
  "semana": 29,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 6:9–7:4",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 6:24–9:7",
    "versiculos": 66
   },
   {
    "referencia": "Mt 13:19-38",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 3:3-9",
    "versiculos": 7
   },
   {
    "referencia": "Pv 23:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 7:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "Jeú executa o juízo anunciado, e os ofícios da igreja são ordenados pela palavra de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 3",
   "sectionId": "belga-s3"
  }
 },
 {
  "dia": 203,
  "semana": 29,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 7:11-16",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 9:8–10:36",
    "versiculos": 66
   },
   {
    "referencia": "Mt 13:39-58",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 3:10-16",
    "versiculos": 7
   },
   {
    "referencia": "Pv 23:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 7:17–8:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "O reino é guardado e julgado pela palavra, e a parábola do semeador mostra o coração que a recebe.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 3",
   "sectionId": "catecismo-maior-s3"
  }
 },
 {
  "dia": 204,
  "semana": 30,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 8:6–9:2",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 11:1–13:3",
    "versiculos": 45
   },
   {
    "referencia": "Mt 14:1-10",
    "versiculos": 10
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 4:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 23:18-22",
    "versiculos": 5
   },
   {
    "referencia": "Sl 9:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Joás é preservado e o reino é restaurado pela graça, e Deus chama os seus para a vida eterna.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo III",
   "sectionId": "westminster-cfw-s3"
  }
 },
 {
  "dia": 205,
  "semana": 30,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 9:9-14",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 13:4–15:12",
    "versiculos": 63
   },
   {
    "referencia": "Mt 14:11-26",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 4:8–5:1",
    "versiculos": 10
   },
   {
    "referencia": "Pv 23:23-27",
    "versiculos": 5
   },
   {
    "referencia": "Sl 9:15-20",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 106,
  "eixo": "Reis fiéis e infiéis se sucedem sob o decreto de Deus, e a piedade é exercitada com contentamento.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça I",
   "sectionId": "dort-s1"
  }
 },
 {
  "dia": 206,
  "semana": 30,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 10:1-6",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 15:13–17:17",
    "versiculos": 63
   },
   {
    "referencia": "Mt 14:27–15:6",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 5:2-10",
    "versiculos": 9
   },
   {
    "referencia": "Pv 23:28-32",
    "versiculos": 5
   },
   {
    "referencia": "Sl 10:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "A palavra de Deus guarda um remanescente em meio à queda, e Cristo alimenta a multidão no deserto.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 12",
   "sectionId": "galicana-s12"
  }
 },
 {
  "dia": 207,
  "semana": 30,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 10:13-18",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 17:18–19:2",
    "versiculos": 63
   },
   {
    "referencia": "Mt 15:7-22",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 5:11-19",
    "versiculos": 9
   },
   {
    "referencia": "Pv 23:33–24:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 11:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 105,
  "eixo": "Ezequias confia no Senhor diante da ameaça, e o bom combate da fé é travado sem amor ao dinheiro.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 1",
   "sectionId": "heidelberg-s1"
  }
 },
 {
  "dia": 208,
  "semana": 30,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 11:7–12:5",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 19:3–21:7",
    "versiculos": 63
   },
   {
    "referencia": "Mt 15:23-37",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 5:20–6:3",
    "versiculos": 9
   },
   {
    "referencia": "Pv 24:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 12:6–13:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 104,
  "eixo": "Manassés e Josias mostram juízo e reforma, e Pedro confessa Cristo, o Filho do Deus vivo.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 8",
   "sectionId": "escocesa-s8"
  }
 },
 {
  "dia": 209,
  "semana": 30,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 13:4–14:3",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 21:8–23:24",
    "versiculos": 63
   },
   {
    "referencia": "Mt 15:38–16:13",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 6:4-12",
    "versiculos": 9
   },
   {
    "referencia": "Pv 24:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 14:4–15:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 104,
  "eixo": "O exílio se aproxima e a promessa não falha, e os ricos são exortados a esperar em Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 16",
   "sectionId": "belga-s16"
  }
 },
 {
  "dia": 210,
  "semana": 30,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 15:3–16:3",
    "versiculos": 6
   },
   {
    "referencia": "2Rs 23:25–25:30",
    "versiculos": 63
   },
   {
    "referencia": "Mt 16:14-28",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "1Tm 6:13-21",
    "versiculos": 9
   },
   {
    "referencia": "Pv 24:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 16:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 104,
  "eixo": "Jerusalém cai, mas Deus preserva o seu povo, e quem pertence a Cristo descansa na eleição graciosa.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 21",
   "sectionId": "breve-catecismo-s21"
  }
 },
 {
  "dia": 211,
  "semana": 31,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 16:10–17:2",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 1:1-47",
    "versiculos": 47
   },
   {
    "referencia": "Mt 17:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 1:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 24:18-20",
    "versiculos": 3
   },
   {
    "referencia": "Sl 17:3-6",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 73,
  "eixo": "As genealogias mostram Deus guardando a aliança de geração em geração, e o dom de Deus é reavivado em Timóteo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo VII",
   "sectionId": "westminster-cfw-s7"
  }
 },
 {
  "dia": 212,
  "semana": 31,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 17:7-10",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 1:48–4:1",
    "versiculos": 87
   },
   {
    "referencia": "Mt 17:9-22",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 1:8–2:2",
    "versiculos": 13
   },
   {
    "referencia": "Pv 24:21-23",
    "versiculos": 3
   },
   {
    "referencia": "Sl 17:11-14",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Os nomes do povo da aliança são contados um a um, e a palavra de Deus não está presa.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 11",
   "sectionId": "breve-catecismo-s11"
  }
 },
 {
  "dia": 213,
  "semana": 31,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 17:15–18:3",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 4:2–6:19",
    "versiculos": 87
   },
   {
    "referencia": "Mt 17:23–18:9",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 2:3-15",
    "versiculos": 13
   },
   {
    "referencia": "Pv 24:24-26",
    "versiculos": 3
   },
   {
    "referencia": "Sl 18:4-7",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Davi é levantado segundo a promessa, e o Filho amado é ouvido no monte da transfiguração.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 13",
   "sectionId": "belga-s13"
  }
 },
 {
  "dia": 214,
  "semana": 31,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 18:8-11",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 6:20–7:25",
    "versiculos": 87
   },
   {
    "referencia": "Mt 18:10-23",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 2:16–3:2",
    "versiculos": 13
   },
   {
    "referencia": "Pv 24:27-29",
    "versiculos": 3
   },
   {
    "referencia": "Sl 18:12-15",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "A arca é trazida com temor e alegria, e a sã doutrina é guardada no Espírito Santo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 27",
   "sectionId": "heidelberg-s27"
  }
 },
 {
  "dia": 215,
  "semana": 31,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 18:16-19",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 7:26–9:32",
    "versiculos": 87
   },
   {
    "referencia": "Mt 18:24–19:2",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 3:3-15",
    "versiculos": 13
   },
   {
    "referencia": "Pv 24:30-32",
    "versiculos": 3
   },
   {
    "referencia": "Sl 18:20-23",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Os valentes de Davi servem ao rei ungido, e o reino dos céus recebe os pequeninos.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 23",
   "sectionId": "helvetica-s23"
  }
 },
 {
  "dia": 216,
  "semana": 31,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 18:24-27",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 9:33–12:14",
    "versiculos": 87
   },
   {
    "referencia": "Mt 19:3-16",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 3:16–4:10",
    "versiculos": 12
   },
   {
    "referencia": "Pv 24:33–25:1",
    "versiculos": 3
   },
   {
    "referencia": "Sl 18:28-31",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A providência reúne Israel ao redor de Davi, e a igreja ora e canta segundo a palavra.",
  "trechoConfessional": {
   "referencia": "FRM, VIII. A Igreja — 3. A adoração a Deus",
   "sectionId": "frm-s52"
  }
 },
 {
  "dia": 217,
  "semana": 31,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 18:32-35",
    "versiculos": 4
   },
   {
    "referencia": "1Cr 12:15–15:29",
    "versiculos": 86
   },
   {
    "referencia": "Mt 19:17-30",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Tm 4:11-22",
    "versiculos": 12
   },
   {
    "referencia": "Pv 25:2-4",
    "versiculos": 3
   },
   {
    "referencia": "Sl 18:36-39",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "O culto é ordenado diante da arca, e quem segue Cristo recebe cem vezes mais e a vida eterna.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXI",
   "sectionId": "westminster-cfw-s21"
  }
 },
 {
  "dia": 218,
  "semana": 32,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 18:40-45",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 16:1-40",
    "versiculos": 40
   },
   {
    "referencia": "Mt 20:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Hb 5:1-8",
    "versiculos": 8
   },
   {
    "referencia": "Pv 25:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 18:46–19:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Davi louva e prepara a casa de Deus pela fé, e Cristo é sacerdote segundo a ordem de Melquisedeque.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 21",
   "sectionId": "heidelberg-s21"
  }
 },
 {
  "dia": 219,
  "semana": 32,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 19:2-7",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 16:41–19:9",
    "versiculos": 56
   },
   {
    "referencia": "Mt 20:15-33",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Hb 5:9–6:6",
    "versiculos": 12
   },
   {
    "referencia": "Pv 25:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 19:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 104,
  "eixo": "A promessa feita a Davi aponta para o Filho, e a fé se apega à esperança como âncora da alma.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIV",
   "sectionId": "westminster-cfw-s14"
  }
 },
 {
  "dia": 220,
  "semana": 32,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 19:14–20:5",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 19:10–22:8",
    "versiculos": 56
   },
   {
    "referencia": "Mt 20:34–21:18",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Hb 6:7-17",
    "versiculos": 11
   },
   {
    "referencia": "Pv 25:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 20:6–21:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "Davi peca, se arrepende e é perdoado, e o novo concerto grava a lei no coração.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 20",
   "sectionId": "galicana-s20"
  }
 },
 {
  "dia": 221,
  "semana": 32,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 21:3-8",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 22:9–24:13",
    "versiculos": 56
   },
   {
    "referencia": "Mt 21:19-37",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Hb 6:18–7:8",
    "versiculos": 11
   },
   {
    "referencia": "Pv 25:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 21:9–22:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "Os levitas e cantores servem em ordem, e os trabalhadores da vinha recebem pela graça, não pelo mérito.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 222,
  "semana": 32,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 22:2-7",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 24:14–26:7",
    "versiculos": 56
   },
   {
    "referencia": "Mt 21:38–22:10",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Hb 7:9-19",
    "versiculos": 11
   },
   {
    "referencia": "Pv 25:25–26:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 22:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 103,
  "eixo": "Salomão é escolhido e instruído por Davi, e Cristo entra em Jerusalém como Rei manso.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XV",
   "sectionId": "westminster-cfw-s15"
  }
 },
 {
  "dia": 223,
  "semana": 32,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 22:14-19",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 26:8–27:30",
    "versiculos": 55
   },
   {
    "referencia": "Mt 22:11-28",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Hb 7:20–8:2",
    "versiculos": 11
   },
   {
    "referencia": "Pv 26:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 22:20-25",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 101,
  "eixo": "Davi entrega a obra e ora pelo povo, e o grande mandamento resume a lei no amor.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 87",
   "sectionId": "breve-catecismo-s87"
  }
 },
 {
  "dia": 224,
  "semana": 32,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 22:26-31",
    "versiculos": 6
   },
   {
    "referencia": "1Cr 27:31–29:30",
    "versiculos": 55
   },
   {
    "referencia": "Mt 22:29-46",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Hb 8:3-13",
    "versiculos": 11
   },
   {
    "referencia": "Pv 26:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 23:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 101,
  "eixo": "As ofertas do povo são voluntárias e alegres, e o crente é justificado somente pela fé em Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 60",
   "sectionId": "heidelberg-s60"
  }
 },
 {
  "dia": 225,
  "semana": 33,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 24:1-6",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 1:1–3:3",
    "versiculos": 38
   },
   {
    "referencia": "Mt 23:1-13",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "Hb 9:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Pv 26:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 24:7–25:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Salomão pede sabedoria e edifica o templo, e Cristo entra no santuário com o próprio sangue.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIII",
   "sectionId": "westminster-cfw-s13"
  }
 },
 {
  "dia": 226,
  "semana": 33,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 25:3-8",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 3:4–6:8",
    "versiculos": 58
   },
   {
    "referencia": "Mt 23:14-34",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Hb 9:12-27",
    "versiculos": 16
   },
   {
    "referencia": "Pv 26:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 25:9-14",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 112,
  "eixo": "A glória enche a casa e o povo ora, e o novo concerto purifica a consciência das obras mortas.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 14",
   "sectionId": "helvetica-s14"
  }
 },
 {
  "dia": 227,
  "semana": 33,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 25:15-20",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 6:9–8:2",
    "versiculos": 58
   },
   {
    "referencia": "Mt 23:35–24:16",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Hb 9:28–10:15",
    "versiculos": 16
   },
   {
    "referencia": "Pv 26:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 25:21–26:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 112,
  "eixo": "Reis se desviam e são chamados de volta, e a fé persevera sem retroceder para a perdição.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 24",
   "sectionId": "belga-s24"
  }
 },
 {
  "dia": 228,
  "semana": 33,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 26:5-10",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 8:3–10:10",
    "versiculos": 57
   },
   {
    "referencia": "Mt 24:17-37",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Hb 10:16-31",
    "versiculos": 16
   },
   {
    "referencia": "Pv 26:27–27:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 26:11–27:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 111,
  "eixo": "Asa e Josafá buscam ao Senhor em meio à guerra, e os heróis da fé vencem pela promessa.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 35",
   "sectionId": "breve-catecismo-s35"
  }
 },
 {
  "dia": 229,
  "semana": 33,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 27:5-10",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 10:11–13:9",
    "versiculos": 57
   },
   {
    "referencia": "Mt 24:38–25:6",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Hb 10:32–11:8",
    "versiculos": 16
   },
   {
    "referencia": "Pv 27:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 27:11–28:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "O culto é restaurado e o povo é ensinado, e Jesus denuncia a hipocrisia e chama à vigilância.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo IX",
   "sectionId": "artigos-39-s9"
  }
 },
 {
  "dia": 230,
  "semana": 33,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 28:3-8",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 13:10–16:10",
    "versiculos": 57
   },
   {
    "referencia": "Mt 25:7-26",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Hb 11:9-24",
    "versiculos": 16
   },
   {
    "referencia": "Pv 27:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 28:9–29:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "A aliança é renovada diante de Deus, e as virgens prudentes esperam o Noivo com azeite.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 88",
   "sectionId": "heidelberg-s88"
  }
 },
 {
  "dia": 231,
  "semana": 33,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 29:6-11",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 16:11–18:34",
    "versiculos": 57
   },
   {
    "referencia": "Mt 25:27-46",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Hb 11:25-40",
    "versiculos": 16
   },
   {
    "referencia": "Pv 27:14-18",
    "versiculos": 5
   },
   {
    "referencia": "Sl 30:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 110,
  "eixo": "O povo descansa sob reis que buscam a Deus, e as boas obras nascem da gratidão, não do mérito.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 86",
   "sectionId": "heidelberg-s86"
  }
 },
 {
  "dia": 232,
  "semana": 34,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 30:7-12",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 19:1–20:31",
    "versiculos": 42
   },
   {
    "referencia": "Mc 1:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Hb 12:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Pv 27:19-23",
    "versiculos": 5
   },
   {
    "referencia": "Sl 31:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Josafá ordena juízes tementes a Deus, e a disciplina do Pai produz fruto pacífico de justiça.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIX",
   "sectionId": "westminster-cfw-s19"
  }
 },
 {
  "dia": 233,
  "semana": 34,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 31:7-12",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 20:32–24:8",
    "versiculos": 67
   },
   {
    "referencia": "Mc 1:16-38",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "Hb 12:6-14",
    "versiculos": 9
   },
   {
    "referencia": "Pv 27:24–28:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 31:13-18",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "Ezequias restaura a Páscoa e o culto, e os crentes correm olhando firmemente para Jesus.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 12",
   "sectionId": "helvetica-s12"
  }
 },
 {
  "dia": 234,
  "semana": 34,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 31:19-24",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 24:9–26:20",
    "versiculos": 67
   },
   {
    "referencia": "Mc 1:39–2:16",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "Hb 12:15-22",
    "versiculos": 8
   },
   {
    "referencia": "Pv 28:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 32:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Josias ouve a lei e humilha o coração, e Cristo anuncia o reino e chama pescadores de homens.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 25",
   "sectionId": "belga-s25"
  }
 },
 {
  "dia": 235,
  "semana": 34,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 32:7–33:1",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 26:21–29:27",
    "versiculos": 66
   },
   {
    "referencia": "Mc 2:17–3:10",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Hb 12:23–13:1",
    "versiculos": 8
   },
   {
    "referencia": "Pv 28:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 33:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "O povo volta à lei e à oração, e o sacrifício de louvor é oferecido continuamente a Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 116",
   "sectionId": "heidelberg-s116"
  }
 },
 {
  "dia": 236,
  "semana": 34,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 33:8-13",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 29:28–32:9",
    "versiculos": 66
   },
   {
    "referencia": "Mc 3:11-32",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Hb 13:2-9",
    "versiculos": 8
   },
   {
    "referencia": "Pv 28:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 33:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "A queda de Jerusalém mostra o juízo sobre a desobediência, e o semeador semeia a palavra em todo coração.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 103",
   "sectionId": "heidelberg-s103"
  }
 },
 {
  "dia": 237,
  "semana": 34,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 33:20–34:3",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 32:10–34:17",
    "versiculos": 66
   },
   {
    "referencia": "Mc 3:33–4:19",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Hb 13:10-17",
    "versiculos": 8
   },
   {
    "referencia": "Pv 28:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 34:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Ciro decreta a volta do exílio, e os deveres do amor ao próximo são cumpridos em gratidão.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 144",
   "sectionId": "catecismo-maior-s144"
  }
 },
 {
  "dia": 238,
  "semana": 34,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 34:10-15",
    "versiculos": 6
   },
   {
    "referencia": "2Cr 34:18–36:23",
    "versiculos": 66
   },
   {
    "referencia": "Mc 4:20-41",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "Hb 13:18-25",
    "versiculos": 8
   },
   {
    "referencia": "Pv 28:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 34:16-21",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "Deus guarda o seu povo para a restauração, e a oração do Pai Nosso ordena os desejos do coração.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 195",
   "sectionId": "catecismo-maior-s195"
  }
 },
 {
  "dia": 239,
  "semana": 35,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 34:22–35:5",
    "versiculos": 6
   },
   {
    "referencia": "Ed 1:1–2:28",
    "versiculos": 39
   },
   {
    "referencia": "Mc 5:1-16",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Tg 1:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 28:27–29:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 35:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "O povo volta do exílio e reedifica o altar, e a fé provada produz perseverança.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo V",
   "sectionId": "guanabara-s6"
  }
 },
 {
  "dia": 240,
  "semana": 35,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 35:12-17",
    "versiculos": 6
   },
   {
    "referencia": "Ed 2:29–4:6",
    "versiculos": 61
   },
   {
    "referencia": "Mc 5:17-43",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 1:8-18",
    "versiculos": 11
   },
   {
    "referencia": "Pv 29:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 35:18-23",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O templo é lançado entre lágrimas e alegria, e a palavra implantada salva a alma.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 33",
   "sectionId": "belga-s33"
  }
 },
 {
  "dia": 241,
  "semana": 35,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 35:24–36:1",
    "versiculos": 6
   },
   {
    "referencia": "Ed 4:7–7:4",
    "versiculos": 61
   },
   {
    "referencia": "Mc 6:1-27",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 1:19–2:2",
    "versiculos": 11
   },
   {
    "referencia": "Pv 29:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 36:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "Esdras lê a lei e o povo se separa do pecado, e a fé sem obras é morta.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXVII",
   "sectionId": "westminster-cfw-s27"
  }
 },
 {
  "dia": 242,
  "semana": 35,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 36:8–37:1",
    "versiculos": 6
   },
   {
    "referencia": "Ed 7:5–9:1",
    "versiculos": 61
   },
   {
    "referencia": "Mc 6:28-53",
    "versiculos": 26
   }
  ],
  "noite": [
   {
    "referencia": "Tg 2:3-13",
    "versiculos": 11
   },
   {
    "referencia": "Pv 29:14-18",
    "versiculos": 5
   },
   {
    "referencia": "Sl 37:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Neemias ora e levanta os muros, e a língua é refreada pela sabedoria do alto.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 65",
   "sectionId": "heidelberg-s65"
  }
 },
 {
  "dia": 243,
  "semana": 35,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 37:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Ed 9:2–10:44; Ne 1:1-3",
    "versiculos": 61
   },
   {
    "referencia": "Mc 6:54–7:23",
    "versiculos": 26
   }
  ],
  "noite": [
   {
    "referencia": "Tg 2:14-24",
    "versiculos": 11
   },
   {
    "referencia": "Pv 29:19-23",
    "versiculos": 5
   },
   {
    "referencia": "Sl 37:14-19",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "A oposição é vencida com oração e trabalho, e Cristo liberta o endemoninhado e cura a mulher enferma.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 35",
   "sectionId": "heidelberg-s35"
  }
 },
 {
  "dia": 244,
  "semana": 35,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 37:20-25",
    "versiculos": 6
   },
   {
    "referencia": "Ne 1:4–4:1",
    "versiculos": 61
   },
   {
    "referencia": "Mc 7:24–8:12",
    "versiculos": 26
   }
  ],
  "noite": [
   {
    "referencia": "Tg 2:25–3:8",
    "versiculos": 10
   },
   {
    "referencia": "Pv 29:24–30:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 37:26-31",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 114,
  "eixo": "O povo é reunido e instruído na lei, e o Filho do Homem veio para servir e dar a vida.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 18",
   "sectionId": "belga-s18"
  }
 },
 {
  "dia": 245,
  "semana": 35,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 37:32-37",
    "versiculos": 6
   },
   {
    "referencia": "Ne 4:2–6:19",
    "versiculos": 60
   },
   {
    "referencia": "Mc 8:13-38",
    "versiculos": 26
   }
  ],
  "noite": [
   {
    "referencia": "Tg 3:9-18",
    "versiculos": 10
   },
   {
    "referencia": "Pv 30:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 37:38–38:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "A cidade é guardada e o culto restaurado, e quem quer seguir Cristo toma a sua cruz.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 6",
   "sectionId": "escocesa-s6"
  }
 },
 {
  "dia": 246,
  "semana": 36,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 38:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Ne 7:1-42",
    "versiculos": 42
   },
   {
    "referencia": "Mc 9:1-17",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Tg 4:1-3",
    "versiculos": 3
   },
   {
    "referencia": "Pv 30:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 38:10-15",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "O povo confessa os pecados e renova a aliança, e a vida é vapor que passa diante de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 37",
   "sectionId": "belga-s37"
  }
 },
 {
  "dia": 247,
  "semana": 36,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 38:16-21",
    "versiculos": 6
   },
   {
    "referencia": "Ne 7:43–9:19",
    "versiculos": 68
   },
   {
    "referencia": "Mc 9:18-44",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 4:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Pv 30:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 38:22–39:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "A lei é lida e o sábado guardado, e a oração do justo muito pode em seus efeitos.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo IV",
   "sectionId": "guanabara-s5"
  }
 },
 {
  "dia": 248,
  "semana": 36,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 39:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Ne 9:20–11:10",
    "versiculos": 68
   },
   {
    "referencia": "Mc 9:45–10:21",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 4:10-15",
    "versiculos": 6
   },
   {
    "referencia": "Pv 30:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 39:12–40:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "Ester é levantada para livrar o seu povo, e Cristo anuncia a sua morte e ressurreição.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXIII",
   "sectionId": "westminster-cfw-s33"
  }
 },
 {
  "dia": 249,
  "semana": 36,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 40:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Ne 11:11–12:42",
    "versiculos": 68
   },
   {
    "referencia": "Mc 10:22-48",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 4:16–5:4",
    "versiculos": 6
   },
   {
    "referencia": "Pv 30:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 40:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "Hamã é julgado e o povo é preservado, e o Senhor está perto, por isso o coração se firma.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 37",
   "sectionId": "breve-catecismo-s37"
  }
 },
 {
  "dia": 250,
  "semana": 36,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 40:17–41:5",
    "versiculos": 6
   },
   {
    "referencia": "Ne 12:43–13:31; Et 1:1–2:10",
    "versiculos": 68
   },
   {
    "referencia": "Mc 10:49–11:23",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 5:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Pv 30:27-31",
    "versiculos": 5
   },
   {
    "referencia": "Sl 41:6-11",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 118,
  "eixo": "O livramento é celebrado com alegria, e o Filho do Homem vem em glória com os anjos.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 57",
   "sectionId": "heidelberg-s57"
  }
 },
 {
  "dia": 251,
  "semana": 36,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 41:12–42:4",
    "versiculos": 6
   },
   {
    "referencia": "Et 2:11–6:9",
    "versiculos": 68
   },
   {
    "referencia": "Mc 11:24–12:17",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 5:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Pv 30:32–31:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 42:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Deus reverte a sorte do seu povo, e os ricos injustos são advertidos do juízo que vem.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 87",
   "sectionId": "catecismo-maior-s87"
  }
 },
 {
  "dia": 252,
  "semana": 36,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 42:11–43:5",
    "versiculos": 6
   },
   {
    "referencia": "Et 6:10–10:3",
    "versiculos": 67
   },
   {
    "referencia": "Mc 12:18-44",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Tg 5:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Pv 31:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 44:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O povo descansa sob a providência de Deus, e a vida eterna é a esperança de quem espera o Juiz.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 5. O juízo final",
   "sectionId": "frm-s75"
  }
 },
 {
  "dia": 253,
  "semana": 37,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 44:7-10",
    "versiculos": 4
   },
   {
    "referencia": "Jó 1:1–3:9",
    "versiculos": 44
   },
   {
    "referencia": "Lc 13:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 31:9-11",
    "versiculos": 3
   },
   {
    "referencia": "Sl 44:11-14",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 73,
  "eixo": "Jó perde tudo e bendiz o nome do Senhor, e o evangelho é poder de Deus para a salvação.",
  "trechoConfessional": {
   "referencia": "Declaração de Chicago sobre a Inerrância da Bíblia, Artigo I",
   "sectionId": "chicago-s3"
  }
 },
 {
  "dia": 254,
  "semana": 37,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 44:15-18",
    "versiculos": 4
   },
   {
    "referencia": "Jó 3:10–6:15",
    "versiculos": 80
   },
   {
    "referencia": "Lc 13:9-24",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:11-28",
    "versiculos": 18
   },
   {
    "referencia": "Pv 31:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Sl 44:19-22",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Os amigos de Jó falam sem conhecer o coração de Deus, e a ira de Deus se revela contra a impiedade.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 25",
   "sectionId": "galicana-s25"
  }
 },
 {
  "dia": 255,
  "semana": 37,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 44:23-26",
    "versiculos": 4
   },
   {
    "referencia": "Jó 6:16–9:22",
    "versiculos": 80
   },
   {
    "referencia": "Lc 13:25–14:5",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Rm 1:29–2:14",
    "versiculos": 18
   },
   {
    "referencia": "Pv 31:15-17",
    "versiculos": 3
   },
   {
    "referencia": "Sl 45:1-4",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Jó clama por um árbitro entre ele e Deus, e não há justo, nem um sequer.",
  "trechoConfessional": {
   "referencia": "FRM, VII. As Escrituras Sagradas — 4. As Escrituras são aplicadas por Deus, o Espírito Santo",
   "sectionId": "frm-s43"
  }
 },
 {
  "dia": 256,
  "semana": 37,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 45:5-8",
    "versiculos": 4
   },
   {
    "referencia": "Jó 9:23–12:24",
    "versiculos": 79
   },
   {
    "referencia": "Lc 14:6-21",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Rm 2:15–3:3",
    "versiculos": 18
   },
   {
    "referencia": "Pv 31:18-20",
    "versiculos": 3
   },
   {
    "referencia": "Sl 45:9-12",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "A palavra de Deus julga as explicações humanas, e Abraão creu e isso lhe foi imputado por justiça.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 3",
   "sectionId": "breve-catecismo-s3"
  }
 },
 {
  "dia": 257,
  "semana": 37,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 45:13-16",
    "versiculos": 4
   },
   {
    "referencia": "Jó 12:25–15:28",
    "versiculos": 79
   },
   {
    "referencia": "Lc 14:22–15:2",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Rm 3:4-21",
    "versiculos": 18
   },
   {
    "referencia": "Pv 31:21-23",
    "versiculos": 3
   },
   {
    "referencia": "Sl 45:17–46:3",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Jó espera no Redentor que vive, e a figueira estéril é chamada ao arrependimento.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 54",
   "sectionId": "heidelberg-s54"
  }
 },
 {
  "dia": 258,
  "semana": 37,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 46:4-7",
    "versiculos": 4
   },
   {
    "referencia": "Jó 15:29–19:13",
    "versiculos": 79
   },
   {
    "referencia": "Lc 15:3-17",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Rm 3:22–4:8",
    "versiculos": 18
   },
   {
    "referencia": "Pv 31:24-26",
    "versiculos": 3
   },
   {
    "referencia": "Sl 46:8-11",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "O sofrimento não é prova de abandono, e a justificação é pela fé, sem as obras da lei.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXV",
   "sectionId": "westminster-cfw-s25"
  }
 },
 {
  "dia": 259,
  "semana": 37,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 47:1-4",
    "versiculos": 4
   },
   {
    "referencia": "Jó 19:14–21:34",
    "versiculos": 79
   },
   {
    "referencia": "Lc 15:18-32",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Rm 4:9-25",
    "versiculos": 17
   },
   {
    "referencia": "Pv 31:27-29",
    "versiculos": 3
   },
   {
    "referencia": "Sl 47:5-8",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 122,
  "eixo": "Jó descansa na promessa em meio à dor, e o filho pródigo é recebido pelo pai que corre ao seu encontro.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 28",
   "sectionId": "belga-s28"
  }
 },
 {
  "dia": 260,
  "semana": 38,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 47:9–48:3",
    "versiculos": 4
   },
   {
    "referencia": "Jó 22:1–23:14",
    "versiculos": 44
   },
   {
    "referencia": "Lc 16:1-9",
    "versiculos": 9
   }
  ],
  "noite": [
   {
    "referencia": "Rm 5:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Pv 31:30-31; Ec 1:1",
    "versiculos": 3
   },
   {
    "referencia": "Sl 48:4-7",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 73,
  "eixo": "Jó defende a sua integridade diante dos amigos, e justificados pela fé temos paz com Deus.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo X",
   "sectionId": "westminster-cfw-s10"
  }
 },
 {
  "dia": 261,
  "semana": 38,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 48:8-11",
    "versiculos": 4
   },
   {
    "referencia": "Jó 23:15–28:14",
    "versiculos": 85
   },
   {
    "referencia": "Lc 16:10-26",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 5:10–6:5",
    "versiculos": 17
   },
   {
    "referencia": "Ec 1:2-4",
    "versiculos": 3
   },
   {
    "referencia": "Sl 48:12–49:1",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 130,
  "eixo": "Eliú aponta para a grandeza de Deus, e o amor de Deus é derramado pelo Espírito Santo.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 20",
   "sectionId": "breve-catecismo-s20"
  }
 },
 {
  "dia": 262,
  "semana": 38,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 49:2-5",
    "versiculos": 4
   },
   {
    "referencia": "Jó 28:15–31:15",
    "versiculos": 85
   },
   {
    "referencia": "Lc 16:27–17:12",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 6:6-22",
    "versiculos": 17
   },
   {
    "referencia": "Ec 1:5-7",
    "versiculos": 3
   },
   {
    "referencia": "Sl 49:6-9",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 130,
  "eixo": "Deus responde do meio da tempestade, e nada pode separar os eleitos do amor de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XVII",
   "sectionId": "westminster-cfw-s17"
  }
 },
 {
  "dia": 263,
  "semana": 38,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 49:10-13",
    "versiculos": 4
   },
   {
    "referencia": "Jó 31:16–34:4",
    "versiculos": 84
   },
   {
    "referencia": "Lc 17:13-29",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 6:23–7:16",
    "versiculos": 17
   },
   {
    "referencia": "Ec 1:8-10",
    "versiculos": 3
   },
   {
    "referencia": "Sl 49:14-17",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 129,
  "eixo": "Jó se humilha e põe a mão sobre a boca, e a viúva persistente ensina a orar sem desanimar.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 52",
   "sectionId": "heidelberg-s52"
  }
 },
 {
  "dia": 264,
  "semana": 38,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 49:18–50:1",
    "versiculos": 4
   },
   {
    "referencia": "Jó 34:5–37:2",
    "versiculos": 84
   },
   {
    "referencia": "Lc 17:30–18:9",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 7:17–8:7",
    "versiculos": 16
   },
   {
    "referencia": "Ec 1:11-13",
    "versiculos": 3
   },
   {
    "referencia": "Sl 50:2-5",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 128,
  "eixo": "Deus repreende os amigos e restaura Jó, e o publicano desce justificado para sua casa.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 26",
   "sectionId": "belga-s26"
  }
 },
 {
  "dia": 265,
  "semana": 38,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 50:6-9",
    "versiculos": 4
   },
   {
    "referencia": "Jó 37:3–39:21",
    "versiculos": 84
   },
   {
    "referencia": "Lc 18:10-26",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 8:8-23",
    "versiculos": 16
   },
   {
    "referencia": "Ec 1:14-16",
    "versiculos": 3
   },
   {
    "referencia": "Sl 50:10-13",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 128,
  "eixo": "A sorte de Jó é revertida pela graça, e o Espírito intercede pelos santos segundo Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 12",
   "sectionId": "escocesa-s12"
  }
 },
 {
  "dia": 266,
  "semana": 38,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 50:14-17",
    "versiculos": 4
   },
   {
    "referencia": "Jó 39:22–42:17",
    "versiculos": 84
   },
   {
    "referencia": "Lc 18:27-43",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Rm 8:24-39",
    "versiculos": 16
   },
   {
    "referencia": "Ec 1:17–2:1",
    "versiculos": 3
   },
   {
    "referencia": "Sl 50:18-21",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 128,
  "eixo": "Jó descansa sob a mão soberana de Deus, e quem é chamado por Deus é guardado até o fim.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 29",
   "sectionId": "breve-catecismo-s29"
  }
 },
 {
  "dia": 267,
  "semana": 39,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 50:22–51:4",
    "versiculos": 6
   },
   {
    "referencia": "Ct 1:1–3:1",
    "versiculos": 35
   },
   {
    "referencia": "Lc 19:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Ec 2:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 51:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "O amor da aliança é celebrado em Cantares, e Deus tem misericórdia de quem quer ter misericórdia.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo V",
   "sectionId": "westminster-cfw-s5"
  }
 },
 {
  "dia": 268,
  "semana": 39,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 51:11-16",
    "versiculos": 6
   },
   {
    "referencia": "Ct 3:2–6:4",
    "versiculos": 46
   },
   {
    "referencia": "Lc 19:16-35",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:13-29",
    "versiculos": 17
   },
   {
    "referencia": "Ec 2:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 51:17–52:3",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 100,
  "eixo": "Isaías anuncia consolo aos estrangeiros e eunucos, e a palavra de Deus não falhou.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 8",
   "sectionId": "galicana-s8"
  }
 },
 {
  "dia": 269,
  "semana": 39,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 52:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Ct 6:5–8:14; Is 56:1-10",
    "versiculos": 46
   },
   {
    "referencia": "Lc 19:36–20:7",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Rm 9:30–10:13",
    "versiculos": 17
   },
   {
    "referencia": "Ec 2:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 53:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 100,
  "eixo": "O Servo traz boas novas aos quebrantados, e Israel é amado por causa dos patriarcas.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 6",
   "sectionId": "helvetica-s6"
  }
 },
 {
  "dia": 270,
  "semana": 39,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 54:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Is 56:11–59:9",
    "versiculos": 46
   },
   {
    "referencia": "Lc 20:8-27",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Rm 10:14–11:9",
    "versiculos": 17
   },
   {
    "referencia": "Ec 2:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 54:7–55:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 100,
  "eixo": "O jejum que Deus escolhe é praticar a justiça, e o culto racional oferece o corpo em sacrifício vivo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 28",
   "sectionId": "heidelberg-s28"
  }
 },
 {
  "dia": 271,
  "semana": 39,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 55:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Is 59:10–62:1",
    "versiculos": 46
   },
   {
    "referencia": "Lc 20:28-47",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Rm 11:10-25",
    "versiculos": 16
   },
   {
    "referencia": "Ec 2:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 55:12-17",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 99,
  "eixo": "Novos céus e nova terra são prometidos, e Zaqueu é alcançado pela graça que busca o perdido.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo I",
   "sectionId": "artigos-39-s1"
  }
 },
 {
  "dia": 272,
  "semana": 39,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 55:18-23",
    "versiculos": 6
   },
   {
    "referencia": "Is 62:2–65:4",
    "versiculos": 46
   },
   {
    "referencia": "Lc 21:1-19",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Rm 11:26–12:5",
    "versiculos": 16
   },
   {
    "referencia": "Ec 3:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 56:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 98,
  "eixo": "A glória do Senhor enche Sião restaurada, e os dons são exercitados em amor na igreja.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo II",
   "sectionId": "westminster-cfw-s2"
  }
 },
 {
  "dia": 273,
  "semana": 39,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 56:7-12",
    "versiculos": 6
   },
   {
    "referencia": "Is 65:5–66:24",
    "versiculos": 45
   },
   {
    "referencia": "Lc 21:20-38",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Rm 12:6-21",
    "versiculos": 16
   },
   {
    "referencia": "Ec 3:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Sl 56:13–57:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 97,
  "eixo": "O povo descansa na aliança eterna, e Cristo anuncia a vinda do reino com poder e glória.",
  "trechoConfessional": {
   "referencia": "FRM, VIII. A Igreja — 5. Os sacramentos",
   "sectionId": "frm-s54"
  }
 },
 {
  "dia": 274,
  "semana": 40,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 57:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Jr 1:1–2:16",
    "versiculos": 35
   },
   {
    "referencia": "Lc 22:1-18",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Rm 13:1-9",
    "versiculos": 9
   },
   {
    "referencia": "Ec 3:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Sl 58:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 79,
  "eixo": "Jeremias é chamado antes de nascer, e a noite vai avançada e o dia se aproxima.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 17",
   "sectionId": "galicana-s17"
  }
 },
 {
  "dia": 275,
  "semana": 40,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 58:7–59:1",
    "versiculos": 6
   },
   {
    "referencia": "Jr 2:17–4:10",
    "versiculos": 56
   },
   {
    "referencia": "Lc 22:19-45",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 13:10–14:10",
    "versiculos": 15
   },
   {
    "referencia": "Ec 3:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Sl 59:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "O povo abandona a fonte de águas vivas, e o amor cumpre a lei para com o próximo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 21",
   "sectionId": "belga-s21"
  }
 },
 {
  "dia": 276,
  "semana": 40,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 59:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Jr 4:11–6:4",
    "versiculos": 56
   },
   {
    "referencia": "Lc 22:46–23:1",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 14:11–15:2",
    "versiculos": 15
   },
   {
    "referencia": "Ec 3:21–4:3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 59:14–60:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "O templo sem arrependimento é denunciado, e os fracos na fé são acolhidos sem contenda.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça II",
   "sectionId": "dort-s2"
  }
 },
 {
  "dia": 277,
  "semana": 40,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 60:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Jr 6:5–7:30",
    "versiculos": 56
   },
   {
    "referencia": "Lc 23:2-28",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:3-17",
    "versiculos": 15
   },
   {
    "referencia": "Ec 4:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 60:9–61:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "Jeremias chora pelo povo e chama à conversão, e Cristo institui a Ceia na noite em que foi entregue.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 33",
   "sectionId": "breve-catecismo-s33"
  }
 },
 {
  "dia": 278,
  "semana": 40,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 61:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Jr 7:31–10:4",
    "versiculos": 56
   },
   {
    "referencia": "Lc 23:29-55",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:18-32",
    "versiculos": 15
   },
   {
    "referencia": "Ec 4:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 62:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "A aliança quebrada é julgada, e o Filho do Homem sofre segundo o determinado conselho de Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 37",
   "sectionId": "heidelberg-s37"
  }
 },
 {
  "dia": 279,
  "semana": 40,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 62:7-12",
    "versiculos": 6
   },
   {
    "referencia": "Jr 10:5–12:11",
    "versiculos": 55
   },
   {
    "referencia": "Lc 23:56–24:26",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 15:33–16:13",
    "versiculos": 14
   },
   {
    "referencia": "Ec 4:14–5:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 63:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "O profeta é perseguido pela palavra, e Deus esmaga Satanás debaixo dos pés dos santos.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XI",
   "sectionId": "westminster-cfw-s11"
  }
 },
 {
  "dia": 280,
  "semana": 40,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 63:7–64:1",
    "versiculos": 6
   },
   {
    "referencia": "Jr 12:12–14:22",
    "versiculos": 55
   },
   {
    "referencia": "Lc 24:27-53",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Rm 16:14-27",
    "versiculos": 14
   },
   {
    "referencia": "Ec 5:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 64:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 113,
  "eixo": "O remanescente descansa na promessa, e o Cristo ressurreto abre as Escrituras no caminho de Emaús.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 70",
   "sectionId": "catecismo-maior-s70"
  }
 },
 {
  "dia": 281,
  "semana": 41,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 64:8–65:3",
    "versiculos": 6
   },
   {
    "referencia": "Jr 15:1–16:10",
    "versiculos": 31
   },
   {
    "referencia": "Jo 1:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Gl 1:1-13",
    "versiculos": 13
   },
   {
    "referencia": "Ec 5:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 65:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 76,
  "eixo": "Jeremias intercede por um povo endurecido, e a nova vida nasce do Espírito, não da carne.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 14",
   "sectionId": "helvetica-s14"
  }
 },
 {
  "dia": 282,
  "semana": 41,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 65:10–66:2",
    "versiculos": 6
   },
   {
    "referencia": "Jr 16:11–18:16",
    "versiculos": 54
   },
   {
    "referencia": "Jo 1:16-41",
    "versiculos": 26
   }
  ],
  "noite": [
   {
    "referencia": "Gl 1:14–2:12",
    "versiculos": 23
   },
   {
    "referencia": "Ec 5:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 66:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 120,
  "eixo": "O profeta é perseguido pela palavra, e Cristo liberta da maldição da lei.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XV",
   "sectionId": "westminster-cfw-s15"
  }
 },
 {
  "dia": 283,
  "semana": 41,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 66:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Jr 18:17–21:14",
    "versiculos": 54
   },
   {
    "referencia": "Jo 1:42–2:15",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "Gl 2:13–3:14",
    "versiculos": 23
   },
   {
    "referencia": "Ec 5:18–6:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 66:15-20",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "O oleiro refaz o vaso quebrado, e o Verbo se fez carne e habitou entre nós.",
  "trechoConfessional": {
   "referencia": "Confissão de Genebra, Artigo IX",
   "sectionId": "genebra-s9"
  }
 },
 {
  "dia": 284,
  "semana": 41,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 67:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Jr 22:1–23:24",
    "versiculos": 54
   },
   {
    "referencia": "Jo 2:16–3:15",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "Gl 3:15–4:8",
    "versiculos": 23
   },
   {
    "referencia": "Ec 6:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 67:7–68:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "O sábado e a justiça são desprezados, e o fruto do Espírito vence as obras da carne.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 88",
   "sectionId": "heidelberg-s88"
  }
 },
 {
  "dia": 285,
  "semana": 41,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 68:6-11",
    "versiculos": 6
   },
   {
    "referencia": "Jr 23:25–25:28",
    "versiculos": 54
   },
   {
    "referencia": "Jo 3:16–4:4",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "Gl 4:9-31",
    "versiculos": 23
   },
   {
    "referencia": "Ec 6:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 68:12-17",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "A nova aliança é prometida no meio do juízo, e a água viva sacia a sede da alma.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 24",
   "sectionId": "belga-s24"
  }
 },
 {
  "dia": 286,
  "semana": 41,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 68:18-23",
    "versiculos": 6
   },
   {
    "referencia": "Jr 25:29–27:19",
    "versiculos": 53
   },
   {
    "referencia": "Jo 4:5-29",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "Gl 5:1-22",
    "versiculos": 22
   },
   {
    "referencia": "Ec 7:1-5",
    "versiculos": 5
   },
   {
    "referencia": "Sl 68:24-29",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 117,
  "eixo": "Jeremias compra o campo em sinal de esperança, e quem crê no Filho tem a vida eterna.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 87",
   "sectionId": "breve-catecismo-s87"
  }
 },
 {
  "dia": 287,
  "semana": 41,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 68:30-35",
    "versiculos": 6
   },
   {
    "referencia": "Jr 27:20–29:32",
    "versiculos": 52
   },
   {
    "referencia": "Jo 4:30-54",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "Gl 5:23–6:18",
    "versiculos": 22
   },
   {
    "referencia": "Ec 7:6-10",
    "versiculos": 5
   },
   {
    "referencia": "Sl 69:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O povo descansa na promessa da restauração, e a fé opera pelo amor.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 20",
   "sectionId": "galicana-s20"
  }
 },
 {
  "dia": 288,
  "semana": 42,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 69:7-12",
    "versiculos": 6
   },
   {
    "referencia": "Jr 30:1–31:6",
    "versiculos": 30
   },
   {
    "referencia": "Jo 5:1-21",
    "versiculos": 21
   }
  ],
  "noite": [
   {
    "referencia": "Ef 1:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Ec 7:11-15",
    "versiculos": 5
   },
   {
    "referencia": "Sl 69:13-18",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 82,
  "eixo": "A aliança nova grava a lei no coração, e Deus abençoa os seus em Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 195",
   "sectionId": "catecismo-maior-s195"
  }
 },
 {
  "dia": 289,
  "semana": 42,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 69:19-24",
    "versiculos": 6
   },
   {
    "referencia": "Jr 31:7–32:16",
    "versiculos": 50
   },
   {
    "referencia": "Jo 5:22–6:9",
    "versiculos": 35
   }
  ],
  "noite": [
   {
    "referencia": "Ef 1:15–2:15",
    "versiculos": 24
   },
   {
    "referencia": "Ec 7:16-20",
    "versiculos": 5
   },
   {
    "referencia": "Sl 69:25-30",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Raquel chora e é consolada, e a igreja é edificada como templo do Espírito.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 23",
   "sectionId": "helvetica-s23"
  }
 },
 {
  "dia": 290,
  "semana": 42,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 69:31-36",
    "versiculos": 6
   },
   {
    "referencia": "Jr 32:17–33:22",
    "versiculos": 50
   },
   {
    "referencia": "Jo 6:10-44",
    "versiculos": 35
   }
  ],
  "noite": [
   {
    "referencia": "Ef 2:16–3:17",
    "versiculos": 24
   },
   {
    "referencia": "Ec 7:21-25",
    "versiculos": 5
   },
   {
    "referencia": "Sl 70:1–71:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Jeremias ora na prisão e Deus responde, e a oração é feita com perseverança.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXI",
   "sectionId": "westminster-cfw-s21"
  }
 },
 {
  "dia": 291,
  "semana": 42,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 71:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Jr 33:23–36:5",
    "versiculos": 50
   },
   {
    "referencia": "Jo 6:45–7:8",
    "versiculos": 35
   }
  ],
  "noite": [
   {
    "referencia": "Ef 3:18–4:20",
    "versiculos": 24
   },
   {
    "referencia": "Ec 7:26–8:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 71:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 126,
  "eixo": "O rei queima o rolo, mas a palavra permanece, e o pão da vida sustenta o povo.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 98",
   "sectionId": "breve-catecismo-s98"
  }
 },
 {
  "dia": 292,
  "semana": 42,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 71:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Jr 36:6–38:2",
    "versiculos": 50
   },
   {
    "referencia": "Jo 7:9-43",
    "versiculos": 35
   }
  ],
  "noite": [
   {
    "referencia": "Ef 4:21–5:11",
    "versiculos": 23
   },
   {
    "referencia": "Ec 8:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 71:20–72:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 125,
  "eixo": "O cativeiro é anunciado sem ilusão, e os deveres do lar são ordenados no Senhor.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 103",
   "sectionId": "heidelberg-s103"
  }
 },
 {
  "dia": 293,
  "semana": 42,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 72:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Jr 38:3–40:6",
    "versiculos": 50
   },
   {
    "referencia": "Jo 7:44–8:25",
    "versiculos": 35
   }
  ],
  "noite": [
   {
    "referencia": "Ef 5:12–6:1",
    "versiculos": 23
   },
   {
    "referencia": "Ec 8:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 72:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 125,
  "eixo": "Gedalias é morto e o remanescente foge, e a luz do mundo chama a andar sem trevas.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 25",
   "sectionId": "belga-s25"
  }
 },
 {
  "dia": 294,
  "semana": 42,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 72:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Jr 40:7–42:22",
    "versiculos": 50
   },
   {
    "referencia": "Jo 8:26-59",
    "versiculos": 34
   }
  ],
  "noite": [
   {
    "referencia": "Ef 6:2-24",
    "versiculos": 23
   },
   {
    "referencia": "Ec 8:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 72:20–73:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "O povo descansa sob a promessa, e a armadura de Deus guarda quem ora.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 144",
   "sectionId": "catecismo-maior-s144"
  }
 },
 {
  "dia": 295,
  "semana": 43,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 73:6-8",
    "versiculos": 3
   },
   {
    "referencia": "Jr 43:1–44:23",
    "versiculos": 36
   },
   {
    "referencia": "Jo 9:1-17",
    "versiculos": 17
   }
  ],
  "noite": [
   {
    "referencia": "Fp 1:1-18",
    "versiculos": 18
   },
   {
    "referencia": "Ec 8:17–9:2",
    "versiculos": 3
   },
   {
    "referencia": "Sl 73:9-11",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 80,
  "eixo": "Babilônia cai sob o juízo de Deus, e Cristo é a imagem do Deus invisível.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 54",
   "sectionId": "heidelberg-s54"
  }
 },
 {
  "dia": 296,
  "semana": 43,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 73:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Jr 44:24–48:13",
    "versiculos": 60
   },
   {
    "referencia": "Jo 9:18–10:5",
    "versiculos": 29
   }
  ],
  "noite": [
   {
    "referencia": "Fp 1:19–2:19",
    "versiculos": 31
   },
   {
    "referencia": "Ec 9:3-5",
    "versiculos": 3
   },
   {
    "referencia": "Sl 73:15-17",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 129,
  "eixo": "Ezequiel vê a glória do Senhor no exílio, e a alegria permanece mesmo nas cadeias.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXVII",
   "sectionId": "westminster-cfw-s27"
  }
 },
 {
  "dia": 297,
  "semana": 43,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 73:18-20",
    "versiculos": 3
   },
   {
    "referencia": "Jr 48:14–49:26",
    "versiculos": 60
   },
   {
    "referencia": "Jo 10:6-34",
    "versiculos": 29
   }
  ],
  "noite": [
   {
    "referencia": "Fp 2:20–3:19",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:6-8",
    "versiculos": 3
   },
   {
    "referencia": "Sl 73:21-23",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 128,
  "eixo": "O profeta come o rolo e anuncia a palavra, e o bom Pastor dá a vida pelas ovelhas.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo IX",
   "sectionId": "guanabara-s10"
  }
 },
 {
  "dia": 298,
  "semana": 43,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 73:24-26",
    "versiculos": 3
   },
   {
    "referencia": "Jr 49:27–51:1",
    "versiculos": 60
   },
   {
    "referencia": "Jo 10:35–11:21",
    "versiculos": 29
   }
  ],
  "noite": [
   {
    "referencia": "Fp 3:20–4:23; Cl 1:1-5",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:9-11",
    "versiculos": 3
   },
   {
    "referencia": "Sl 73:27–74:1",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 128,
  "eixo": "A glória se afasta do templo profanado, e a plenitude de Deus habita em Cristo.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 299,
  "semana": 43,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 74:2-4",
    "versiculos": 3
   },
   {
    "referencia": "Jr 51:2-61",
    "versiculos": 60
   },
   {
    "referencia": "Jo 11:22-50",
    "versiculos": 29
   }
  ],
  "noite": [
   {
    "referencia": "Cl 1:6–2:6",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:12-14",
    "versiculos": 3
   },
   {
    "referencia": "Sl 74:5-7",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 128,
  "eixo": "O atalaia avisa a casa de Israel, e o grão de trigo morre para dar muito fruto.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 33",
   "sectionId": "belga-s33"
  }
 },
 {
  "dia": 300,
  "semana": 43,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 74:8-10",
    "versiculos": 3
   },
   {
    "referencia": "Jr 51:62–52:34; Ez 1:1-23",
    "versiculos": 60
   },
   {
    "referencia": "Jo 11:51–12:22",
    "versiculos": 29
   }
  ],
  "noite": [
   {
    "referencia": "Cl 2:7–3:13",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:15-17",
    "versiculos": 3
   },
   {
    "referencia": "Sl 74:11-13",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 128,
  "eixo": "Jeremias termina e Ezequiel continua, e a igreja é o corpo de Cristo, sua cabeça.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 6",
   "sectionId": "escocesa-s6"
  }
 },
 {
  "dia": 301,
  "semana": 43,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 74:14-16",
    "versiculos": 3
   },
   {
    "referencia": "Ez 1:24–4:17",
    "versiculos": 59
   },
   {
    "referencia": "Jo 12:23-50",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Cl 3:14–4:18",
    "versiculos": 30
   },
   {
    "referencia": "Ec 9:18–10:2",
    "versiculos": 3
   },
   {
    "referencia": "Sl 74:17-19",
    "versiculos": 3
   }
  ],
  "totalVersiculos": 126,
  "eixo": "O povo descansa na presença do Senhor, e a paz de Deus guarda coração e mente.",
  "trechoConfessional": {
   "referencia": "FRM, VIII. A Igreja — 3. A adoração a Deus",
   "sectionId": "frm-s52"
  }
 },
 {
  "dia": 302,
  "semana": 44,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 74:20–75:2",
    "versiculos": 6
   },
   {
    "referencia": "Ez 5:1–7:4",
    "versiculos": 35
   },
   {
    "referencia": "Jo 13:1-11",
    "versiculos": 11
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 1:1–2:2",
    "versiculos": 12
   },
   {
    "referencia": "Ec 10:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 75:3-8",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 75,
  "eixo": "A glória deixa Jerusalém, mas Deus guarda o remanescente, e o Senhor virá com os seus santos.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XVII",
   "sectionId": "westminster-cfw-s17"
  }
 },
 {
  "dia": 303,
  "semana": 44,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 75:9–76:4",
    "versiculos": 6
   },
   {
    "referencia": "Ez 7:5–10:9",
    "versiculos": 61
   },
   {
    "referencia": "Jo 13:12-31",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 2:3–3:3",
    "versiculos": 21
   },
   {
    "referencia": "Ec 10:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 76:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "Os ídolos do templo são expostos, e a fé, o amor e a esperança permanecem.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXIII",
   "sectionId": "westminster-cfw-s33"
  }
 },
 {
  "dia": 304,
  "semana": 44,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 76:11–77:4",
    "versiculos": 6
   },
   {
    "referencia": "Ez 10:10–12:23",
    "versiculos": 61
   },
   {
    "referencia": "Jo 13:32–14:13",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 3:4–4:11",
    "versiculos": 21
   },
   {
    "referencia": "Ec 10:13-17",
    "versiculos": 5
   },
   {
    "referencia": "Sl 77:5-10",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "O coração de pedra será trocado por coração de carne, e Cristo prepara lugar para os seus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 37",
   "sectionId": "belga-s37"
  }
 },
 {
  "dia": 305,
  "semana": 44,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 77:11-16",
    "versiculos": 6
   },
   {
    "referencia": "Ez 12:24–16:2",
    "versiculos": 61
   },
   {
    "referencia": "Jo 14:14–15:2",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 4:12–5:14",
    "versiculos": 21
   },
   {
    "referencia": "Ec 10:18–11:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 77:17–78:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "A alma que pecar, essa morrerá, e o Consolador convence o mundo do pecado.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 57",
   "sectionId": "heidelberg-s57"
  }
 },
 {
  "dia": 306,
  "semana": 44,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 78:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Ez 16:3-63",
    "versiculos": 61
   },
   {
    "referencia": "Jo 15:3-22",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "1Ts 5:15-28; 2Ts 1:1-7",
    "versiculos": 21
   },
   {
    "referencia": "Ec 11:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:9-14",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 119,
  "eixo": "Jerusalém é comparada à esposa infiel, e a videira verdadeira dá fruto em quem permanece.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo IV",
   "sectionId": "guanabara-s5"
  }
 },
 {
  "dia": 307,
  "semana": 44,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 78:15-20",
    "versiculos": 6
   },
   {
    "referencia": "Ez 17:1–19:4",
    "versiculos": 60
   },
   {
    "referencia": "Jo 15:23–16:14",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 1:8–2:15",
    "versiculos": 20
   },
   {
    "referencia": "Ec 11:8–12:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:21-26",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 116,
  "eixo": "O juízo sobre as nações é anunciado, e o dia do Senhor vem como ladrão de noite.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 87",
   "sectionId": "catecismo-maior-s87"
  }
 },
 {
  "dia": 308,
  "semana": 44,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 78:27-32",
    "versiculos": 6
   },
   {
    "referencia": "Ez 19:5–20:49",
    "versiculos": 59
   },
   {
    "referencia": "Jo 16:15-33",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "2Ts 2:16–3:18",
    "versiculos": 20
   },
   {
    "referencia": "Ec 12:3-7",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:33-38",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 115,
  "eixo": "O povo descansa na esperança da ressurreição, e a tristeza se converterá em alegria.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 5. O juízo final",
   "sectionId": "frm-s75"
  }
 },
 {
  "dia": 309,
  "semana": 45,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 78:39-44",
    "versiculos": 6
   },
   {
    "referencia": "Ez 21:1–22:8",
    "versiculos": 40
   },
   {
    "referencia": "Mt 1:1-8",
    "versiculos": 8
   }
  ],
  "noite": [
   {
    "referencia": "1Co 1:1-16",
    "versiculos": 16
   },
   {
    "referencia": "Ec 12:8-12",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:45-50",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 81,
  "eixo": "A espada do juízo é desembainhada, e a palavra da cruz é poder de Deus.",
  "trechoConfessional": {
   "referencia": "Declaração de Cambridge, Sola Fide",
   "sectionId": "cambridge-s9"
  }
 },
 {
  "dia": 310,
  "semana": 45,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 78:51-56",
    "versiculos": 6
   },
   {
    "referencia": "Ez 22:9–23:46",
    "versiculos": 69
   },
   {
    "referencia": "Mt 1:9-22",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Co 1:17–2:12",
    "versiculos": 27
   },
   {
    "referencia": "Ec 12:13-14; Pv 1:1-3",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:57-62",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 127,
  "eixo": "Os pastores de Israel são julgados, e ninguém se gloria diante de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 17",
   "sectionId": "galicana-s17"
  }
 },
 {
  "dia": 311,
  "semana": 45,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 78:63-68",
    "versiculos": 6
   },
   {
    "referencia": "Ez 23:47–27:1",
    "versiculos": 69
   },
   {
    "referencia": "Mt 1:23–2:11",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Co 2:13–3:23",
    "versiculos": 27
   },
   {
    "referencia": "Pv 1:4-8",
    "versiculos": 5
   },
   {
    "referencia": "Sl 78:69–79:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 127,
  "eixo": "O coração novo e o Espírito novo são prometidos, e o justo viverá pela fé.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 86",
   "sectionId": "heidelberg-s86"
  }
 },
 {
  "dia": 312,
  "semana": 45,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 79:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Ez 27:2–29:8",
    "versiculos": 69
   },
   {
    "referencia": "Mt 2:12–3:2",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Co 4:1–5:6",
    "versiculos": 27
   },
   {
    "referencia": "Pv 1:9-13",
    "versiculos": 5
   },
   {
    "referencia": "Sl 79:9–80:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 127,
  "eixo": "Os ossos secos ouvem a palavra e vivem, e a fé recebe Cristo e seus benefícios.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 86",
   "sectionId": "breve-catecismo-s86"
  }
 },
 {
  "dia": 313,
  "semana": 45,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 80:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Ez 29:9–32:12",
    "versiculos": 69
   },
   {
    "referencia": "Mt 3:3-16",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "1Co 5:7–6:20",
    "versiculos": 27
   },
   {
    "referencia": "Pv 1:14-18",
    "versiculos": 5
   },
   {
    "referencia": "Sl 80:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 127,
  "eixo": "A nova aliança limpa o povo por amor do nome de Deus, e Jesus anuncia o reino e chama ao arrependimento.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça II",
   "sectionId": "dort-s2"
  }
 },
 {
  "dia": 314,
  "semana": 45,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 80:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Ez 32:13–34:16",
    "versiculos": 69
   },
   {
    "referencia": "Mt 3:17–4:12",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 7:1-27",
    "versiculos": 27
   },
   {
    "referencia": "Pv 1:19-23",
    "versiculos": 5
   },
   {
    "referencia": "Sl 81:1-6",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 126,
  "eixo": "Gogue é derrotado pelo Senhor, e o corpo é templo do Espírito Santo.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 22",
   "sectionId": "belga-s22"
  }
 },
 {
  "dia": 315,
  "semana": 45,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 81:7-12",
    "versiculos": 6
   },
   {
    "referencia": "Ez 34:17–36:38",
    "versiculos": 68
   },
   {
    "referencia": "Mt 4:13-25",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 7:28–8:13",
    "versiculos": 26
   },
   {
    "referencia": "Pv 1:24-28",
    "versiculos": 5
   },
   {
    "referencia": "Sl 81:13–82:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 124,
  "eixo": "O povo descansa na graça que salva, e a sabedoria de Deus confunde a do mundo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XIV",
   "sectionId": "westminster-cfw-s14"
  }
 },
 {
  "dia": 316,
  "semana": 46,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 82:3-6",
    "versiculos": 4
   },
   {
    "referencia": "Ez 37:1–38:2",
    "versiculos": 30
   },
   {
    "referencia": "Mt 5:1-13",
    "versiculos": 13
   }
  ],
  "noite": [
   {
    "referencia": "1Co 9:1-23",
    "versiculos": 23
   },
   {
    "referencia": "Pv 1:29-31",
    "versiculos": 3
   },
   {
    "referencia": "Sl 82:7–83:2",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 77,
  "eixo": "A visão do templo mostra a glória que volta, e a Escritura é a regra de fé e prática.",
  "trechoConfessional": {
   "referencia": "Declaração de Cambridge, Sola Scriptura",
   "sectionId": "cambridge-s3"
  }
 },
 {
  "dia": 317,
  "semana": 46,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 83:3-6",
    "versiculos": 4
   },
   {
    "referencia": "Ez 38:3–40:2",
    "versiculos": 52
   },
   {
    "referencia": "Mt 5:14-35",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 9:24–11:3",
    "versiculos": 40
   },
   {
    "referencia": "Pv 1:32–2:1",
    "versiculos": 3
   },
   {
    "referencia": "Sl 83:7-10",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "O rio que sai do templo dá vida, e o amor é o caminho mais excelente.",
  "trechoConfessional": {
   "referencia": "Declaração de Chicago sobre a Inerrância da Bíblia, Artigo I",
   "sectionId": "chicago-s3"
  }
 },
 {
  "dia": 318,
  "semana": 46,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 83:11-14",
    "versiculos": 4
   },
   {
    "referencia": "Ez 40:3–41:5",
    "versiculos": 52
   },
   {
    "referencia": "Mt 5:36–6:9",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 11:4–12:9",
    "versiculos": 40
   },
   {
    "referencia": "Pv 2:2-4",
    "versiculos": 3
   },
   {
    "referencia": "Sl 83:15-18",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "A terra é repartida com justiça, e a ceia é celebrada conforme a palavra do Senhor.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 1",
   "sectionId": "helvetica-s1"
  }
 },
 {
  "dia": 319,
  "semana": 46,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 84:1-4",
    "versiculos": 4
   },
   {
    "referencia": "Ez 41:6–43:11",
    "versiculos": 52
   },
   {
    "referencia": "Mt 6:10-31",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 12:10–14:5",
    "versiculos": 40
   },
   {
    "referencia": "Pv 2:5-7",
    "versiculos": 3
   },
   {
    "referencia": "Sl 84:5-8",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 125,
  "eixo": "O nome da cidade é o Senhor está ali, e os dons servem à edificação da igreja.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 21",
   "sectionId": "heidelberg-s21"
  }
 },
 {
  "dia": 320,
  "semana": 46,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 84:9-12",
    "versiculos": 4
   },
   {
    "referencia": "Ez 43:12–45:5",
    "versiculos": 52
   },
   {
    "referencia": "Mt 6:32–7:19",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 14:6–15:4",
    "versiculos": 39
   },
   {
    "referencia": "Pv 2:8-10",
    "versiculos": 3
   },
   {
    "referencia": "Sl 85:1-4",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 124,
  "eixo": "Ezequiel termina com a presença de Deus, e Cristo ressurreto é o fundamento da fé.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo VI",
   "sectionId": "artigos-39-s6"
  }
 },
 {
  "dia": 321,
  "semana": 46,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 85:5-8",
    "versiculos": 4
   },
   {
    "referencia": "Ez 45:6–47:7",
    "versiculos": 51
   },
   {
    "referencia": "Mt 7:20–8:12",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 15:5-43",
    "versiculos": 39
   },
   {
    "referencia": "Pv 2:11-13",
    "versiculos": 3
   },
   {
    "referencia": "Sl 85:9-12",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "A palavra pregada não é vã, e quem ouve e pratica edifica sobre a rocha.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 4",
   "sectionId": "galicana-s4"
  }
 },
 {
  "dia": 322,
  "semana": 46,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 85:13–86:3",
    "versiculos": 4
   },
   {
    "referencia": "Ez 47:8–48:35",
    "versiculos": 51
   },
   {
    "referencia": "Mt 8:13-34",
    "versiculos": 22
   }
  ],
  "noite": [
   {
    "referencia": "1Co 15:44–16:24",
    "versiculos": 39
   },
   {
    "referencia": "Pv 2:14-16",
    "versiculos": 3
   },
   {
    "referencia": "Sl 86:4-7",
    "versiculos": 4
   }
  ],
  "totalVersiculos": 123,
  "eixo": "O povo descansa sob a autoridade da Escritura, e o corpo ressuscitará em glória.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo I",
   "sectionId": "westminster-cfw-s1"
  }
 },
 {
  "dia": 323,
  "semana": 47,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 86:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Dn 7:1-23",
    "versiculos": 23
   },
   {
    "referencia": "Mt 9:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Co 1:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 2:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 86:14–87:2",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 66,
  "eixo": "O Filho do Homem recebe o reino eterno, e em Cristo há consolação em toda tribulação.",
  "trechoConfessional": {
   "referencia": "Declaração de Cambridge, Solo Christus",
   "sectionId": "cambridge-s5"
  }
 },
 {
  "dia": 324,
  "semana": 47,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 87:3–88:1",
    "versiculos": 6
   },
   {
    "referencia": "Dn 7:24–9:8",
    "versiculos": 40
   },
   {
    "referencia": "Mt 9:15–10:1",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "2Co 1:13–2:8",
    "versiculos": 20
   },
   {
    "referencia": "Pv 2:22–3:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 88:2-7",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 102,
  "eixo": "Daniel ora e confessa o pecado do povo, e Deus reconciliou consigo o mundo em Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 13",
   "sectionId": "galicana-s13"
  }
 },
 {
  "dia": 325,
  "semana": 47,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 88:8-13",
    "versiculos": 6
   },
   {
    "referencia": "Dn 9:9–10:21",
    "versiculos": 40
   },
   {
    "referencia": "Mt 10:2-26",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "2Co 2:9–3:11",
    "versiculos": 20
   },
   {
    "referencia": "Pv 3:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 88:14–89:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 102,
  "eixo": "A visão das setenta semanas aponta para o Ungido, e o tesouro está em vasos de barro.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 11",
   "sectionId": "helvetica-s11"
  }
 },
 {
  "dia": 326,
  "semana": 47,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 89:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Dn 11:1-40",
    "versiculos": 40
   },
   {
    "referencia": "Mt 10:27–11:8",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 3:12–4:13",
    "versiculos": 20
   },
   {
    "referencia": "Pv 3:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 101,
  "eixo": "Oseias anuncia o amor que busca a esposa infiel, e só Cristo é o Mediador entre Deus e os homens.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 23",
   "sectionId": "breve-catecismo-s23"
  }
 },
 {
  "dia": 327,
  "semana": 47,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 89:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Dn 11:41–12:13; Os 1:1–2:11",
    "versiculos": 40
   },
   {
    "referencia": "Mt 11:9–12:2",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 4:14–5:15",
    "versiculos": 20
   },
   {
    "referencia": "Pv 3:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:20-25",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 101,
  "eixo": "O povo é chamado de volta ao Senhor, e quem está em Cristo é nova criatura.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 26",
   "sectionId": "belga-s26"
  }
 },
 {
  "dia": 328,
  "semana": 47,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 89:26-31",
    "versiculos": 6
   },
   {
    "referencia": "Os 2:12–5:3",
    "versiculos": 39
   },
   {
    "referencia": "Mt 12:3-26",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 5:16–6:14",
    "versiculos": 20
   },
   {
    "referencia": "Pv 3:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:32-37",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 100,
  "eixo": "A misericórdia é preferida ao sacrifício, e o ministério da reconciliação é confiado à igreja.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 31",
   "sectionId": "heidelberg-s31"
  }
 },
 {
  "dia": 329,
  "semana": 47,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 89:38-43",
    "versiculos": 6
   },
   {
    "referencia": "Os 5:4–7:16",
    "versiculos": 39
   },
   {
    "referencia": "Mt 12:27-50",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 6:15–7:16",
    "versiculos": 20
   },
   {
    "referencia": "Pv 3:25-29",
    "versiculos": 5
   },
   {
    "referencia": "Sl 89:44-49",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 100,
  "eixo": "O povo descansa no Senhor e Salvador, e o jugo de Cristo é suave e leve.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 7",
   "sectionId": "escocesa-s7"
  }
 },
 {
  "dia": 330,
  "semana": 48,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 89:50–90:3",
    "versiculos": 6
   },
   {
    "referencia": "Os 8:1–9:6",
    "versiculos": 20
   },
   {
    "referencia": "Mt 13:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "2Co 8:1-11",
    "versiculos": 11
   },
   {
    "referencia": "Pv 3:30-34",
    "versiculos": 5
   },
   {
    "referencia": "Sl 90:4-9",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 62,
  "eixo": "Deus é santo e não vem com ira destruidora, e toda glória pertence somente a ele.",
  "trechoConfessional": {
   "referencia": "Trinta e Nove Artigos da Religião, Artigo I",
   "sectionId": "artigos-39-s1"
  }
 },
 {
  "dia": 331,
  "semana": 48,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 90:10-15",
    "versiculos": 6
   },
   {
    "referencia": "Os 9:7–11:9",
    "versiculos": 35
   },
   {
    "referencia": "Mt 13:15-39",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "2Co 8:12–9:6",
    "versiculos": 19
   },
   {
    "referencia": "Pv 3:35–4:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 90:16–91:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 96,
  "eixo": "Joel anuncia o derramamento do Espírito, e a fraqueza do apóstolo exalta o poder de Cristo.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo II",
   "sectionId": "westminster-cfw-s2"
  }
 },
 {
  "dia": 332,
  "semana": 48,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 91:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Os 11:10–14:2",
    "versiculos": 35
   },
   {
    "referencia": "Mt 13:40–14:6",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "2Co 9:7–10:10",
    "versiculos": 19
   },
   {
    "referencia": "Pv 4:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 91:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 96,
  "eixo": "Amós denuncia a injustiça dos poderosos, e a generosidade glorifica a Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 24",
   "sectionId": "heidelberg-s24"
  }
 },
 {
  "dia": 333,
  "semana": 48,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 92:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Os 14:3-9; Jl 1:1–2:8",
    "versiculos": 35
   },
   {
    "referencia": "Mt 14:7-31",
    "versiculos": 25
   }
  ],
  "noite": [
   {
    "referencia": "2Co 10:11–11:11",
    "versiculos": 19
   },
   {
    "referencia": "Pv 4:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 92:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 96,
  "eixo": "O Senhor ruge de Sião em juízo, e a graça basta, porque o poder se aperfeiçoa na fraqueza.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 4",
   "sectionId": "breve-catecismo-s4"
  }
 },
 {
  "dia": 334,
  "semana": 48,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 92:13–93:3",
    "versiculos": 6
   },
   {
    "referencia": "Jl 2:9–3:11",
    "versiculos": 35
   },
   {
    "referencia": "Mt 14:32–15:19",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 11:12-30",
    "versiculos": 19
   },
   {
    "referencia": "Pv 4:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 93:4–94:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 95,
  "eixo": "O povo é chamado a buscar o Senhor e viver, e Pedro confessa Cristo, o Filho do Deus vivo.",
  "trechoConfessional": {
   "referencia": "Confissão Tetrapolitana, Capítulo II",
   "sectionId": "tetrapolitana-s3"
  }
 },
 {
  "dia": 335,
  "semana": 48,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 94:5-10",
    "versiculos": 6
   },
   {
    "referencia": "Jl 3:12-21; Am 1:1–2:10",
    "versiculos": 35
   },
   {
    "referencia": "Mt 15:20–16:4",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 11:31–12:16",
    "versiculos": 19
   },
   {
    "referencia": "Pv 4:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 94:11-16",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 95,
  "eixo": "A idolatria é julgada sem parcialidade, e quem se gloria, glorie-se no Senhor.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 1",
   "sectionId": "belga-s1"
  }
 },
 {
  "dia": 336,
  "semana": 48,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 94:17-22",
    "versiculos": 6
   },
   {
    "referencia": "Am 2:11–4:13",
    "versiculos": 34
   },
   {
    "referencia": "Mt 16:5-28",
    "versiculos": 24
   }
  ],
  "noite": [
   {
    "referencia": "2Co 12:17–13:13",
    "versiculos": 18
   },
   {
    "referencia": "Pv 4:25–5:2",
    "versiculos": 5
   },
   {
    "referencia": "Sl 94:23–95:5",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 93,
  "eixo": "O povo descansa na majestade de Deus, e o reino dos céus é como tesouro escondido.",
  "trechoConfessional": {
   "referencia": "Segunda Confissão Helvética, Capítulo 6",
   "sectionId": "helvetica-s6"
  }
 },
 {
  "dia": 337,
  "semana": 49,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 95:6–96:2",
    "versiculos": 8
   },
   {
    "referencia": "Am 5:1-23",
    "versiculos": 23
   },
   {
    "referencia": "Mt 17:1-14",
    "versiculos": 14
   }
  ],
  "noite": [
   {
    "referencia": "Ap 1:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 5:3-8",
    "versiculos": 6
   },
   {
    "referencia": "Sl 96:3-10",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 71,
  "eixo": "A tenda caída de Davi será levantada, e a graça alcança quem não merece.",
  "trechoConfessional": {
   "referencia": "Declaração de Cambridge, Sola Gratia",
   "sectionId": "cambridge-s7"
  }
 },
 {
  "dia": 338,
  "semana": 49,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 96:11–97:5",
    "versiculos": 8
   },
   {
    "referencia": "Am 5:24–7:13",
    "versiculos": 31
   },
   {
    "referencia": "Mt 17:15–18:6",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 1:13–2:9",
    "versiculos": 17
   },
   {
    "referencia": "Pv 5:9-14",
    "versiculos": 6
   },
   {
    "referencia": "Sl 97:6–98:1",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 89,
  "eixo": "Zacarias vê o sumo sacerdote vestido de roupas limpas, e o Cordeiro é digno de abrir o livro.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça I",
   "sectionId": "dort-s1"
  }
 },
 {
  "dia": 339,
  "semana": 49,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 98:2-9",
    "versiculos": 8
   },
   {
    "referencia": "Am 7:14–9:13",
    "versiculos": 31
   },
   {
    "referencia": "Mt 18:7-25",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 2:10-26",
    "versiculos": 17
   },
   {
    "referencia": "Pv 5:15-20",
    "versiculos": 6
   },
   {
    "referencia": "Sl 99:1-8",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 89,
  "eixo": "O castiçal e as oliveiras mostram o Espírito que sustenta, e as igrejas são chamadas a vencer.",
  "trechoConfessional": {
   "referencia": "Confissão da Guanabara, Artigo XVI",
   "sectionId": "guanabara-s17"
  }
 },
 {
  "dia": 340,
  "semana": 49,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 99:9–101:2",
    "versiculos": 8
   },
   {
    "referencia": "Am 9:14-15; Zc 1:1–2:8",
    "versiculos": 31
   },
   {
    "referencia": "Mt 18:26–19:9",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 2:27–3:14",
    "versiculos": 17
   },
   {
    "referencia": "Pv 5:21–6:3",
    "versiculos": 6
   },
   {
    "referencia": "Sl 101:3–102:2",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 89,
  "eixo": "O jejum vira festa pela misericórdia de Deus, e a salvação é somente pela graça.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 60",
   "sectionId": "heidelberg-s60"
  }
 },
 {
  "dia": 341,
  "semana": 49,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 102:3-10",
    "versiculos": 8
   },
   {
    "referencia": "Zc 2:9–5:2",
    "versiculos": 31
   },
   {
    "referencia": "Mt 19:10-28",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 3:15–4:9",
    "versiculos": 17
   },
   {
    "referencia": "Pv 6:4-9",
    "versiculos": 6
   },
   {
    "referencia": "Sl 102:11-18",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 89,
  "eixo": "O Rei humilde vem montado em jumento, e os selos são abertos pelo Cordeiro.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 21",
   "sectionId": "belga-s21"
  }
 },
 {
  "dia": 342,
  "semana": 49,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 102:19-26",
    "versiculos": 8
   },
   {
    "referencia": "Zc 5:3–7:7",
    "versiculos": 31
   },
   {
    "referencia": "Mt 19:29–20:16",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Ap 4:10–6:1",
    "versiculos": 17
   },
   {
    "referencia": "Pv 6:10-15",
    "versiculos": 6
   },
   {
    "referencia": "Sl 102:27–103:6",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 88,
  "eixo": "A graça imerecida levanta o pecador, e os trabalhadores da vinha recebem pela bondade do dono.",
  "trechoConfessional": {
   "referencia": "Confissão Galicana (La Rochelle), Artigo 18",
   "sectionId": "galicana-s18"
  }
 },
 {
  "dia": 343,
  "semana": 49,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 103:7-14",
    "versiculos": 8
   },
   {
    "referencia": "Zc 7:8–8:23",
    "versiculos": 30
   },
   {
    "referencia": "Mt 20:17-34",
    "versiculos": 18
   }
  ],
  "noite": [
   {
    "referencia": "Ap 6:2-17",
    "versiculos": 16
   },
   {
    "referencia": "Pv 6:16-21",
    "versiculos": 6
   },
   {
    "referencia": "Sl 103:15-22",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 86,
  "eixo": "O povo descansa na graça soberana, e o céu canta ao que foi morto e remiu os seus.",
  "trechoConfessional": {
   "referencia": "FRM, V. A obra de salvação realizada por Deus — 2. A chamada e a eleição da parte de Deus",
   "sectionId": "frm-s26"
  }
 },
 {
  "dia": 344,
  "semana": 50,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 104:1-6",
    "versiculos": 6
   },
   {
    "referencia": "Zc 9:1–10:1",
    "versiculos": 18
   },
   {
    "referencia": "Mt 21:1-16",
    "versiculos": 16
   }
  ],
  "noite": [
   {
    "referencia": "Ap 7:1-10",
    "versiculos": 10
   },
   {
    "referencia": "Pv 6:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:7-12",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 61,
  "eixo": "O Rei entra humilde em Jerusalém, e a multidão selada adora diante do trono.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XVII",
   "sectionId": "westminster-cfw-s17"
  }
 },
 {
  "dia": 345,
  "semana": 50,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 104:13-18",
    "versiculos": 6
   },
   {
    "referencia": "Zc 10:2–12:2",
    "versiculos": 30
   },
   {
    "referencia": "Mt 21:17-44",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Ap 7:11–8:11",
    "versiculos": 18
   },
   {
    "referencia": "Pv 6:27-31",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:19-24",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 93,
  "eixo": "O pastor é ferido e as ovelhas dispersas, e as testemunhas profetizam sob perseguição.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 52",
   "sectionId": "heidelberg-s52"
  }
 },
 {
  "dia": 346,
  "semana": 50,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 104:25-30",
    "versiculos": 6
   },
   {
    "referencia": "Zc 12:3–14:9",
    "versiculos": 30
   },
   {
    "referencia": "Mt 21:45–22:26",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Ap 8:12–9:16",
    "versiculos": 18
   },
   {
    "referencia": "Pv 6:32–7:1",
    "versiculos": 5
   },
   {
    "referencia": "Sl 104:31–105:1",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 93,
  "eixo": "Sofonias anuncia o dia do Senhor, e quem perseverar até o fim será salvo.",
  "trechoConfessional": {
   "referencia": "Confissão Escocesa, Capítulo 8",
   "sectionId": "escocesa-s8"
  }
 },
 {
  "dia": 347,
  "semana": 50,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 105:2-7",
    "versiculos": 6
   },
   {
    "referencia": "Zc 14:10-21; Sf 1:1-18",
    "versiculos": 30
   },
   {
    "referencia": "Mt 22:27–23:8",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Ap 9:17–11:2",
    "versiculos": 18
   },
   {
    "referencia": "Pv 7:2-6",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:8-13",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 93,
  "eixo": "Malaquias denuncia o culto frio e promete o mensageiro, e o dragão persegue a mulher e sua descendência.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 38",
   "sectionId": "breve-catecismo-s38"
  }
 },
 {
  "dia": 348,
  "semana": 50,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 105:14-19",
    "versiculos": 6
   },
   {
    "referencia": "Sf 2:1–3:15",
    "versiculos": 30
   },
   {
    "referencia": "Mt 23:9-36",
    "versiculos": 28
   }
  ],
  "noite": [
   {
    "referencia": "Ap 11:3–12:1",
    "versiculos": 18
   },
   {
    "referencia": "Pv 7:7-11",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:20-25",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 93,
  "eixo": "O remanescente humilde confia no nome do Senhor, e a besta exige adoração que só Deus merece.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 16",
   "sectionId": "belga-s16"
  }
 },
 {
  "dia": 349,
  "semana": 50,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 105:26-31",
    "versiculos": 6
   },
   {
    "referencia": "Sf 3:16-20; Ml 1:1–2:11",
    "versiculos": 30
   },
   {
    "referencia": "Mt 23:37–24:24",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Ap 12:2–13:1",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:12-16",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:32-37",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 91,
  "eixo": "A igreja perseguida testemunha sem amar a própria vida, e Cristo anuncia a tribulação e a sua vinda.",
  "trechoConfessional": {
   "referencia": "Cânones de Dort, Cabeça V",
   "sectionId": "dort-s4"
  }
 },
 {
  "dia": 350,
  "semana": 50,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 105:38-43",
    "versiculos": 6
   },
   {
    "referencia": "Ml 2:12–4:6",
    "versiculos": 30
   },
   {
    "referencia": "Mt 24:25-51",
    "versiculos": 27
   }
  ],
  "noite": [
   {
    "referencia": "Ap 13:2-18",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:17-21",
    "versiculos": 5
   },
   {
    "referencia": "Sl 105:44–106:4",
    "versiculos": 6
   }
  ],
  "totalVersiculos": 91,
  "eixo": "O povo descansa na perseverança dos santos, e o Cordeiro pastoreia os que sofreram.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 3. A segunda vinda de Cristo",
   "sectionId": "frm-s73"
  }
 },
 {
  "dia": 351,
  "semana": 51,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 106:5-12",
    "versiculos": 8
   },
   {
    "referencia": "Dn 7:1-18",
    "versiculos": 18
   },
   {
    "referencia": "Mt 25:1-23",
    "versiculos": 23
   }
  ],
  "noite": [
   {
    "referencia": "Ap 14:1-12",
    "versiculos": 12
   },
   {
    "referencia": "Pv 7:22-26",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:13-20",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 74,
  "eixo": "O Filho do Homem reina sobre todos os povos, e o Cordeiro está no monte Sião com os seus.",
  "trechoConfessional": {
   "referencia": "Breve Catecismo de Westminster, Pergunta 102",
   "sectionId": "breve-catecismo-s102"
  }
 },
 {
  "dia": 352,
  "semana": 51,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 106:21-28",
    "versiculos": 8
   },
   {
    "referencia": "Dn 7:19–8:14",
    "versiculos": 24
   },
   {
    "referencia": "Mt 25:24–26:8",
    "versiculos": 31
   }
  ],
  "noite": [
   {
    "referencia": "Ap 14:13–16:1",
    "versiculos": 17
   },
   {
    "referencia": "Pv 7:27–8:4",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:29-36",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 93,
  "eixo": "Os reinos da terra passam, e Babilônia cai sob o juízo de Deus.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 58",
   "sectionId": "heidelberg-s58"
  }
 },
 {
  "dia": 353,
  "semana": 51,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 106:37-44",
    "versiculos": 8
   },
   {
    "referencia": "Dn 8:15–9:11",
    "versiculos": 24
   },
   {
    "referencia": "Mt 26:9-39",
    "versiculos": 31
   }
  ],
  "noite": [
   {
    "referencia": "Ap 16:2-18",
    "versiculos": 17
   },
   {
    "referencia": "Pv 8:5-9",
    "versiculos": 5
   },
   {
    "referencia": "Sl 106:45–107:4",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 93,
  "eixo": "Daniel é guardado na cova e na fornalha da história, e o Rei dos reis vence com a palavra da sua boca.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 49",
   "sectionId": "heidelberg-s49"
  }
 },
 {
  "dia": 354,
  "semana": 51,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 107:5-12",
    "versiculos": 8
   },
   {
    "referencia": "Dn 9:12–10:8",
    "versiculos": 24
   },
   {
    "referencia": "Mt 26:40-70",
    "versiculos": 31
   }
  ],
  "noite": [
   {
    "referencia": "Ap 16:19–17:14",
    "versiculos": 17
   },
   {
    "referencia": "Pv 8:10-14",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:13-20",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 93,
  "eixo": "O juízo final separa justos e ímpios, e as bodas do Cordeiro são anunciadas.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 123",
   "sectionId": "heidelberg-s123"
  }
 },
 {
  "dia": 355,
  "semana": 51,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 107:21-28",
    "versiculos": 8
   },
   {
    "referencia": "Dn 10:9–11:11",
    "versiculos": 24
   },
   {
    "referencia": "Mt 26:71–27:26",
    "versiculos": 31
   }
  ],
  "noite": [
   {
    "referencia": "Ap 17:15–18:13",
    "versiculos": 17
   },
   {
    "referencia": "Pv 8:15-19",
    "versiculos": 5
   },
   {
    "referencia": "Sl 107:29-36",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 93,
  "eixo": "A esperança do reino sustenta os santos, e as virgens prudentes esperam o Noivo.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 89",
   "sectionId": "catecismo-maior-s89"
  }
 },
 {
  "dia": 356,
  "semana": 51,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 107:37–108:1",
    "versiculos": 8
   },
   {
    "referencia": "Dn 11:12-35",
    "versiculos": 24
   },
   {
    "referencia": "Mt 27:27-56",
    "versiculos": 30
   }
  ],
  "noite": [
   {
    "referencia": "Ap 18:14–19:5",
    "versiculos": 16
   },
   {
    "referencia": "Pv 8:20-24",
    "versiculos": 5
   },
   {
    "referencia": "Sl 108:2-9",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 91,
  "eixo": "Cristo Rei julga as nações com justiça, e toda autoridade lhe foi dada no céu e na terra.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 90",
   "sectionId": "catecismo-maior-s90"
  }
 },
 {
  "dia": 357,
  "semana": 51,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 108:10–109:4",
    "versiculos": 8
   },
   {
    "referencia": "Dn 11:36–12:13",
    "versiculos": 23
   },
   {
    "referencia": "Mt 27:57–28:20",
    "versiculos": 30
   }
  ],
  "noite": [
   {
    "referencia": "Ap 19:6-21",
    "versiculos": 16
   },
   {
    "referencia": "Pv 8:25-29",
    "versiculos": 5
   },
   {
    "referencia": "Sl 109:5-12",
    "versiculos": 8
   }
  ],
  "totalVersiculos": 90,
  "eixo": "O povo descansa sob o reinado de Cristo, e o céu se abre para o Cavaleiro fiel e verdadeiro.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 4. A ressurreição dos mortos",
   "sectionId": "frm-s74"
  }
 },
 {
  "dia": 358,
  "semana": 52,
  "diaSemana": "Domingo",
  "desdobramento": "promessa",
  "manha": [
   {
    "referencia": "Sl 109:13-24",
    "versiculos": 12
   },
   {
    "referencia": "Is 40:1-14",
    "versiculos": 14
   },
   {
    "referencia": "Lc 1:1-15",
    "versiculos": 15
   }
  ],
  "noite": [
   {
    "referencia": "Ap 20:1-7",
    "versiculos": 7
   },
   {
    "referencia": "Pv 8:30–9:3",
    "versiculos": 10
   },
   {
    "referencia": "Sl 109:25–110:5",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 70,
  "eixo": "Consolai o meu povo, diz o Deus de vocês, e o milênio e o juízo final são anunciados.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXII",
   "sectionId": "westminster-cfw-s32"
  }
 },
 {
  "dia": 359,
  "semana": 52,
  "diaSemana": "Segunda",
  "desdobramento": "cumprimento",
  "manha": [
   {
    "referencia": "Sl 110:6–111:10",
    "versiculos": 12
   },
   {
    "referencia": "Is 40:15–53:2",
    "versiculos": 19
   },
   {
    "referencia": "Lc 1:16-35",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Ap 20:8–21:2",
    "versiculos": 10
   },
   {
    "referencia": "Pv 9:4-13",
    "versiculos": 10
   },
   {
    "referencia": "Sl 112:1–113:2",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 83,
  "eixo": "O Servo sofredor carrega as nossas dores, e novos céus e nova terra descem de Deus.",
  "trechoConfessional": {
   "referencia": "Confissão Belga, Artigo 37",
   "sectionId": "belga-s37"
  }
 },
 {
  "dia": 360,
  "semana": 52,
  "diaSemana": "Terça",
  "desdobramento": "contraste",
  "manha": [
   {
    "referencia": "Sl 113:3–114:5",
    "versiculos": 12
   },
   {
    "referencia": "Is 53:3–60:9",
    "versiculos": 19
   },
   {
    "referencia": "Lc 1:36-55",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Ap 21:3-12",
    "versiculos": 10
   },
   {
    "referencia": "Pv 9:14–10:5",
    "versiculos": 10
   },
   {
    "referencia": "Sl 114:6–115:9",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 83,
  "eixo": "Sião resplandece com a glória do Senhor, e não haverá mais morte, nem pranto, nem dor.",
  "trechoConfessional": {
   "referencia": "Catecismo Maior de Westminster, Pergunta 87",
   "sectionId": "catecismo-maior-s87"
  }
 },
 {
  "dia": 361,
  "semana": 52,
  "diaSemana": "Quarta",
  "desdobramento": "exemplo",
  "manha": [
   {
    "referencia": "Sl 115:10–116:3",
    "versiculos": 12
   },
   {
    "referencia": "Is 60:10–61:6",
    "versiculos": 19
   },
   {
    "referencia": "Lc 1:56-75",
    "versiculos": 20
   }
  ],
  "noite": [
   {
    "referencia": "Ap 21:13-21",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:6-15",
    "versiculos": 10
   },
   {
    "referencia": "Sl 116:4-15",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 82,
  "eixo": "O Espírito unge o mensageiro de boas novas, e o rio da vida corre do trono de Deus e do Cordeiro.",
  "trechoConfessional": {
   "referencia": "Catecismo de Genebra, Perguntas 1 a 2",
   "sectionId": "catecismo-genebra-s1-2"
  }
 },
 {
  "dia": 362,
  "semana": 52,
  "diaSemana": "Quinta",
  "desdobramento": "ensino",
  "manha": [
   {
    "referencia": "Sl 116:16–118:6",
    "versiculos": 12
   },
   {
    "referencia": "Is 61:7–65:13",
    "versiculos": 18
   },
   {
    "referencia": "Lc 1:76–2:14",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 21:22–22:3",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:16-25",
    "versiculos": 10
   },
   {
    "referencia": "Sl 118:7-18",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 80,
  "eixo": "A nova criação é prometida por Deus, e Zacarias e Isabel recebem a promessa do precursor.",
  "trechoConfessional": {
   "referencia": "Confissão de Fé de Westminster, Capítulo XXXIII",
   "sectionId": "westminster-cfw-s33"
  }
 },
 {
  "dia": 363,
  "semana": 52,
  "diaSemana": "Sexta",
  "desdobramento": "prática",
  "manha": [
   {
    "referencia": "Sl 118:19–119:1",
    "versiculos": 12
   },
   {
    "referencia": "Is 65:14–66:6",
    "versiculos": 18
   },
   {
    "referencia": "Lc 2:15-33",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 22:4-12",
    "versiculos": 9
   },
   {
    "referencia": "Pv 10:26–11:3",
    "versiculos": 10
   },
   {
    "referencia": "Sl 119:2-13",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 80,
  "eixo": "O ano termina em ação de graças, e Maria guarda todas estas coisas no coração.",
  "trechoConfessional": {
   "referencia": "Catecismo de Heidelberg, Pergunta 57",
   "sectionId": "heidelberg-s57"
  }
 },
 {
  "dia": 364,
  "semana": 52,
  "diaSemana": "Sábado",
  "desdobramento": "descanso",
  "manha": [
   {
    "referencia": "Sl 119:14-25",
    "versiculos": 12
   },
   {
    "referencia": "Is 66:7-24",
    "versiculos": 18
   },
   {
    "referencia": "Lc 2:34-52",
    "versiculos": 19
   }
  ],
  "noite": [
   {
    "referencia": "Ap 22:13-21",
    "versiculos": 9
   },
   {
    "referencia": "Pv 11:4-13",
    "versiculos": 10
   },
   {
    "referencia": "Sl 119:26-37",
    "versiculos": 12
   }
  ],
  "totalVersiculos": 80,
  "eixo": "O povo descansa na esperança e olha para o Advento, e o Espírito e a noiva dizem: vem.",
  "trechoConfessional": {
   "referencia": "FRM, XII. Escatologia — 7. A nova criação",
   "sectionId": "frm-s77"
  }
 }
];
