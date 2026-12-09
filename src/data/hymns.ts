export type HymnSeasonBucket =
  | 'advento'
  | 'natal'
  | 'epifania'
  | 'quaresma'
  | 'semana_santa'
  | 'pascoa'
  | 'ascensao'
  | 'pentecostes'
  | 'trindade'
  | 'comum';

export type HymnMomentBucket =
  | 'invocacao'
  | 'confissao'
  | 'perdao'
  | 'louvor'
  | 'palavra'
  | 'ceia'
  | 'consagracao'
  | 'consolo'
  | 'envio';

export interface CuratedHymn {
  id: string;
  videoId: string;
  title: string;
  origin: string;
  url: string;
  fonte: string;
  seasons: HymnSeasonBucket[];
  moments: HymnMomentBucket[];
  devotional?: boolean;
  psalmAlbum?: boolean;
  isAlbumOrCollection?: boolean;
  ceiaOnly?: boolean;
  funeralOnly?: boolean;
  titleDivergentOnYoutube?: boolean;
}

/**
 * Acervo completo dos 207 novos links diretos presentes em `hinos.json`
 * (`hino-001` a `hino-207`, `existente_no_site: false`), mantendo exclusivamente
 * o formato simples `https://www.youtube.com/watch?v=<ID>` (sem `list=` e sem `start_radio=1`).
 */
export const CURATED_HYMNS: CuratedHymn[] = [
  {
    "id": "hino-001",
    "videoId": "dyh-Vd21LSc",
    "title": "Veni, Veni Emmanuel (Ó vem, ó vem, Emanuel)",
    "origin": "Hino do Advento, antífonas Ó, séc. XII",
    "url": "https://www.youtube.com/watch?v=dyh-Vd21LSc",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-002",
    "videoId": "UnCteiChedQ",
    "title": "Ó vem, Emanuel",
    "origin": "Hino do Advento (O Come, O Come, Emmanuel)",
    "url": "https://www.youtube.com/watch?v=UnCteiChedQ",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-003",
    "videoId": "XUM-42GwQa8",
    "title": "Sentinela, vai-se a noite — HL 1",
    "origin": "Hinário Luterano 1; John Bowring, 1825",
    "url": "https://www.youtube.com/watch?v=XUM-42GwQa8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-004",
    "videoId": "p3Lg8iopDp8",
    "title": "Oh! Vinde, Fiéis (Adeste Fideles)",
    "origin": "Hino de Natal, J. F. Wade, séc. XVIII",
    "url": "https://www.youtube.com/watch?v=p3Lg8iopDp8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-005",
    "videoId": "Utf19Ddopxw",
    "title": "Hinos de Natal — seleção (Noite de Paz; Oh, Vinde Fiéis HCC 90; Natal — Eis dos anjos a harmonia, Cantor Cristão 27)",
    "origin": "Coletânea natalina",
    "url": "https://www.youtube.com/watch?v=Utf19Ddopxw",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ],
    "isAlbumOrCollection": true
  },
  {
    "id": "hino-006",
    "videoId": "PFg6QwX9bY0",
    "title": "O Primeiro Natal (The First Noel)",
    "origin": "Melodia tradicional inglesa; trad. Ruth See",
    "url": "https://www.youtube.com/watch?v=PFg6QwX9bY0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal",
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-007",
    "videoId": "JoUAWQZtxoA",
    "title": "Ó Noite Santa (Cantique de Noël)",
    "origin": "Adolphe Adam, 1847",
    "url": "https://www.youtube.com/watch?v=JoUAWQZtxoA",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-008",
    "videoId": "YdQmOZaSUJY",
    "title": "Hino 10 — Cântico de Natal (\"Em linda noite ao mundo\")",
    "origin": "Hinário Evangélico / Metodista",
    "url": "https://www.youtube.com/watch?v=YdQmOZaSUJY",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-009",
    "videoId": "xEjIAemVD5M",
    "title": "Nasce Jesus — Hino 239",
    "origin": "Hinário Novo Cântico (IPB)",
    "url": "https://www.youtube.com/watch?v=xEjIAemVD5M",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-010",
    "videoId": "w2336kApoV8",
    "title": "Três reis magos do Oriente a sós (We Three Kings)",
    "origin": "Hinário Luterano 564; J. H. Hopkins Jr., 1857",
    "url": "https://www.youtube.com/watch?v=w2336kApoV8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-011",
    "videoId": "be3oZlDKhAY",
    "title": "Rude Cruz (The Old Rugged Cross) — Hino 266",
    "origin": "Hinário Novo Cântico (IPB); George Bennard, 1913",
    "url": "https://www.youtube.com/watch?v=be3oZlDKhAY",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "quaresma"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-012",
    "videoId": "tCrFRyKQjF4",
    "title": "Rude Cruz",
    "origin": "Grande Coral Presbiteriano",
    "url": "https://www.youtube.com/watch?v=tCrFRyKQjF4",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "quaresma"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-013",
    "videoId": "aQKmUfFXjUA",
    "title": "Ao Contemplar a Rude Cruz",
    "origin": "Coral e Orquestra AGAPE, culto de Santa Ceia",
    "url": "https://www.youtube.com/watch?v=aQKmUfFXjUA",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-014",
    "videoId": "ADLr9pYHDOw",
    "title": "Isaías 53 — Projeto Sola",
    "origin": "Projeto Sola, EP Vol. 1; sobre o Servo Sofredor",
    "url": "https://www.youtube.com/watch?v=ADLr9pYHDOw",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "semana_santa"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-015",
    "videoId": "7clLRGKd1q0",
    "title": "Isaías 53 / Glorificar Cristo, Edificar a Igreja — Projeto Sola",
    "origin": "Projeto Sola, versão para o filme",
    "url": "https://www.youtube.com/watch?v=7clLRGKd1q0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "semana_santa"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-016",
    "videoId": "67u54L0RFN0",
    "title": "Sonda-me, ó Deus (na coletânea do Grande Coral)",
    "origin": "Grande Coral Evangélico",
    "url": "https://www.youtube.com/watch?v=67u54L0RFN0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao"
    ],
    "isAlbumOrCollection": true
  },
  {
    "id": "hino-017",
    "videoId": "aUJ8J6lluBE",
    "title": "Ressurreição (Da Sepultura Saiu) — Hino 99",
    "origin": "Cantor Cristão; Robert Lowry",
    "url": "https://www.youtube.com/watch?v=aUJ8J6lluBE",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-018",
    "videoId": "vr5hRM90WwM",
    "title": "Cristo já ressuscitou (Ressurgiu) — Hino 101",
    "origin": "Cantor Cristão; Lyra Davidica, 1708; trad. Henry Maxwell Wright",
    "url": "https://www.youtube.com/watch?v=vr5hRM90WwM",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-019",
    "videoId": "Jxim-KyuzMw",
    "title": "Cristo já ressuscitou — Hino 114",
    "origin": "Novo Hinário Adventista; Charles Wesley",
    "url": "https://www.youtube.com/watch?v=Jxim-KyuzMw",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-020",
    "videoId": "Bi1Nx1Zbtlk",
    "title": "Surrexit Christus Hodie — trajetória do hino de Páscoa",
    "origin": "Hino latino séc. XIV; Bach (BWV 306); Lyra Davidica",
    "url": "https://www.youtube.com/watch?v=Bi1Nx1Zbtlk",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-021",
    "videoId": "f99Qfwya_p0",
    "title": "Vem, Espírito Divino — Hino 65",
    "origin": "Hinário Evangélico",
    "url": "https://www.youtube.com/watch?v=f99Qfwya_p0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-022",
    "videoId": "B-zmEoi91ZY",
    "title": "Vem, Espírito Divino",
    "origin": "Coro Masculino IPJG",
    "url": "https://www.youtube.com/watch?v=B-zmEoi91ZY",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-023",
    "videoId": "lBRMAtNr-F8",
    "title": "Vem, Espírito Santo — Hino 585",
    "origin": "Novo Hinário Adventista; Ariney Balthazar de Oliveira",
    "url": "https://www.youtube.com/watch?v=lBRMAtNr-F8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-024",
    "videoId": "FGEoi_34BKg",
    "title": "Enche-me, Espírito — Vencedores por Cristo (cover)",
    "origin": "Vencedores por Cristo; cover de Isabela Paes",
    "url": "https://www.youtube.com/watch?v=FGEoi_34BKg",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-025",
    "videoId": "kktRQy1sDto",
    "title": "Castelo Forte — Hino 155",
    "origin": "Hinário Novo Cântico (IPB); Martinho Lutero, 1527/1529, sobre o Salmo 46",
    "url": "https://www.youtube.com/watch?v=kktRQy1sDto",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-026",
    "videoId": "_c6JQII6OxE",
    "title": "Castelo Forte",
    "origin": "Lutero / Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=_c6JQII6OxE",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-027",
    "videoId": "Dv0078UVZg0",
    "title": "Ao Deus Grandioso (Grandioso és Tu) — Hino 26",
    "origin": "Hinário Novo Cântico (IPB); \"How Great Thou Art\"",
    "url": "https://www.youtube.com/watch?v=Dv0078UVZg0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum",
      "trindade"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-028",
    "videoId": "0jA1UQ-Mieo",
    "title": "Santo! Santo! Santo! Deus Onipotente",
    "origin": "Hinário Luterano 146",
    "url": "https://www.youtube.com/watch?v=0jA1UQ-Mieo",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum",
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-029",
    "videoId": "ullvWzNXxXk",
    "title": "Mais Perto Quero Estar — Hino 187",
    "origin": "Harpa Cristã; Sarah F. Adams, 1840; Lowell Mason",
    "url": "https://www.youtube.com/watch?v=ullvWzNXxXk",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-030",
    "videoId": "n32VDz0f_3I",
    "title": "Ouvi o Salvador Dizer — Grande Coral Evangélico",
    "origin": "Grande Coral Evangélico, álbum \"Oh! Que Belos Hinos\" (2004), faixa 06",
    "url": "https://www.youtube.com/watch?v=n32VDz0f_3I",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "perdao",
      "palavra"
    ]
  },
  {
    "id": "hino-031",
    "videoId": "adu0rmCABJU",
    "title": "Confiança em Cristo — Grande Coral Evangélico",
    "origin": "Grande Coral Evangélico, álbum \"Oh! Que Belos Hinos\" (2004), faixa 09",
    "url": "https://www.youtube.com/watch?v=adu0rmCABJU",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-032",
    "videoId": "FebJHUljOX8",
    "title": "Louvai a Deus — Grande Coral Evangélico",
    "origin": "Grande Coral Evangélico, álbum \"Oh! Que Belos Hinos\" (2004), faixa 15",
    "url": "https://www.youtube.com/watch?v=FebJHUljOX8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ],
    "isAlbumOrCollection": true
  },
  {
    "id": "hino-033",
    "videoId": "Ny_rWSzS-SM",
    "title": "Por Nossa Pátria Oramos — Grande Coral Evangélico",
    "origin": "Grande Coral Evangélico, álbum \"Oh! Que Belos Hinos\" (2004), faixa 08",
    "url": "https://www.youtube.com/watch?v=Ny_rWSzS-SM",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-034",
    "videoId": "vHGO3I7ypSw",
    "title": "Hinos da nossa história — Grande Coral Evangélico e Orquestra",
    "origin": "Coletânea do Grande Coral Evangélico",
    "url": "https://www.youtube.com/watch?v=vHGO3I7ypSw",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ],
    "isAlbumOrCollection": true
  },
  {
    "id": "hino-035",
    "videoId": "S73xsXPJseA",
    "title": "Não a nós, Senhor (Salmo 115)",
    "origin": "Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=S73xsXPJseA",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum",
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-036",
    "videoId": "6EWv-bKm5z8",
    "title": "Sonda-me, ó Deus — Hino 67",
    "origin": "Hinário Novo Cântico (IPB), Salmo 139:23-24",
    "url": "https://www.youtube.com/watch?v=6EWv-bKm5z8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao"
    ]
  },
  {
    "id": "hino-037",
    "videoId": "DEIsgr6rAXU",
    "title": "A Ceia do Senhor — Hino 256",
    "origin": "Novo Hinário Adventista; Philip P. Bliss",
    "url": "https://www.youtube.com/watch?v=DEIsgr6rAXU",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "ceia"
    ],
    "ceiaOnly": true
  },
  {
    "id": "hino-038",
    "videoId": "u0maSDIPQG0",
    "title": "Vinho e Pão",
    "origin": "Vencedores por Cristo, álbum Louvor X (2003)",
    "url": "https://www.youtube.com/watch?v=u0maSDIPQG0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "ceia"
    ],
    "ceiaOnly": true
  },
  {
    "id": "hino-039",
    "videoId": "gBBl7C9jNjY",
    "title": "Hinos de Santa Ceia (álbum)",
    "origin": "Piano e voz, em parceria com PlayHinos",
    "url": "https://www.youtube.com/watch?v=gBBl7C9jNjY",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "ceia"
    ],
    "isAlbumOrCollection": true,
    "ceiaOnly": true
  },
  {
    "id": "hino-040",
    "videoId": "3-SPTwnswUI",
    "title": "Quando a Glória",
    "origin": "Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=3-SPTwnswUI",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "envio",
      "consolo"
    ]
  },
  {
    "id": "hino-041",
    "videoId": "UO8v3U3Xwns",
    "title": "Então se Verá",
    "origin": "Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=UO8v3U3Xwns",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "envio"
    ]
  },
  {
    "id": "hino-042",
    "videoId": "dM-3sBW_Mm4",
    "title": "Bênção Apostólica — Vencedores por Cristo",
    "origin": "Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=dM-3sBW_Mm4",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "envio"
    ]
  },
  {
    "id": "hino-043",
    "videoId": "DrLnLyhZWJ8",
    "title": "Semente e Fruto",
    "origin": "Grupo Logos",
    "url": "https://www.youtube.com/watch?v=DrLnLyhZWJ8",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "palavra",
      "consagracao"
    ],
    "devotional": true
  },
  {
    "id": "hino-044",
    "videoId": "7cqq42re79o",
    "title": "Teu Perdão",
    "origin": "Grupo Logos",
    "url": "https://www.youtube.com/watch?v=7cqq42re79o",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ],
    "devotional": true
  },
  {
    "id": "hino-045",
    "videoId": "yRnAoszdg9Q",
    "title": "Não Temas",
    "origin": "Grupo Logos, álbum Um Novo Dia (1983)",
    "url": "https://www.youtube.com/watch?v=yRnAoszdg9Q",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "devotional": true
  },
  {
    "id": "hino-046",
    "videoId": "Q0aDH-WQp8I",
    "title": "Alguém como eu",
    "origin": "Stênio Marcius, álbum Canções à Meia-Noite",
    "url": "https://www.youtube.com/watch?v=Q0aDH-WQp8I",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo",
      "confissao"
    ],
    "devotional": true
  },
  {
    "id": "hino-047",
    "videoId": "ffDeumZkUxU",
    "title": "Tarde Te Amei",
    "origin": "Stênio Marcius",
    "url": "https://www.youtube.com/watch?v=ffDeumZkUxU",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consagracao",
      "consolo"
    ],
    "devotional": true
  },
  {
    "id": "hino-048",
    "videoId": "d--jFnWZgBc",
    "title": "Tu és Soberano",
    "origin": "Ministério Koinonia, Coral Som do Céu",
    "url": "https://www.youtube.com/watch?v=d--jFnWZgBc",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ],
    "devotional": true
  },
  {
    "id": "hino-049",
    "videoId": "A4f0LeDs1_0",
    "title": "Eu Decidi Jesus",
    "origin": "Koinonia",
    "url": "https://www.youtube.com/watch?v=A4f0LeDs1_0",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consagracao"
    ],
    "devotional": true
  },
  {
    "id": "hino-050",
    "videoId": "ujtBS4VXHpM",
    "title": "Louvor III / Salmos — álbum completo",
    "origin": "Vencedores por Cristo",
    "url": "https://www.youtube.com/watch?v=ujtBS4VXHpM",
    "fonte": "hinos-tradicionais-por-tempo-liturgico.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ],
    "psalmAlbum": true,
    "isAlbumOrCollection": true
  },
  {
    "id": "hino-051",
    "videoId": "KAeZPEtTG4Y",
    "title": "HL 14 - Abri as portas e aclamai",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=KAeZPEtTG4Y",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-052",
    "videoId": "Zhx7AzkJqpw",
    "title": "HL 1 - Sentinela, vai-se a noite",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Zhx7AzkJqpw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-053",
    "videoId": "Ow0LC-nWvzw",
    "title": "HL 2 - Um barco carregado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Ow0LC-nWvzw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-054",
    "videoId": "4LUzMPwhcyk",
    "title": "HL 4 - Vem, depressa, ó Luz das gentes",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=4LUzMPwhcyk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-055",
    "videoId": "Sk9umcrIw78",
    "title": "HL 5 - Ó povo redimido",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Sk9umcrIw78",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-056",
    "videoId": "00kij2vq4uw",
    "title": "HL 6 - Vem o Salvador glorioso",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=00kij2vq4uw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-057",
    "videoId": "EF_TA9GXl84",
    "title": "HL 7 - Vem, Resgate, eterno Bem",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=EF_TA9GXl84",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-058",
    "videoId": "zzQw6TXBHOk",
    "title": "HL 8 - Oh! vinde, em humildade",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=zzQw6TXBHOk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-059",
    "videoId": "uL2r1zGzPNs",
    "title": "HL 9 - Alerta, agraciados",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=uL2r1zGzPNs",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-060",
    "videoId": "umXQlp-sj48",
    "title": "HL 10 - Ó vem, ó vem, Emanuel",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=umXQlp-sj48",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-061",
    "videoId": "9nn_PO086q4",
    "title": "HL 11 - Ide, consolai meu povo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=9nn_PO086q4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-062",
    "videoId": "ZZvlgiBwfmo",
    "title": "HL 12 - Rejubila, Filha de Sião",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=ZZvlgiBwfmo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-063",
    "videoId": "u7v0uvWNXy8",
    "title": "HL 13 - Como hei de receber-te",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=u7v0uvWNXy8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-064",
    "videoId": "6LmOpO59g9U",
    "title": "HL 3 - Ó Salvador, dos altos céus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=6LmOpO59g9U",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "advento"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-065",
    "videoId": "iwsIEI3bisE",
    "title": "573 - Pequena vila de Belém",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 2",
    "url": "https://www.youtube.com/watch?v=iwsIEI3bisE",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-066",
    "videoId": "KwK6gi0-I1A",
    "title": "573 - Pequena vila de Belém",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 1",
    "url": "https://www.youtube.com/watch?v=KwK6gi0-I1A",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-067",
    "videoId": "nMCKOAWaeCA",
    "title": "572 - Já vem perto o Natal",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=nMCKOAWaeCA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-068",
    "videoId": "1iHkpOVxiUM",
    "title": "571 - Num berço de palhas",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=1iHkpOVxiUM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-069",
    "videoId": "VSQ0OJU8vxI",
    "title": "570 - Repousa tranquilo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=VSQ0OJU8vxI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-070",
    "videoId": "KQ8Uz3QViMU",
    "title": "569 - Sê-nos bem-vinda, noite sem par",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=KQ8Uz3QViMU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-071",
    "videoId": "Jdhp6ll8U3E",
    "title": "568 - Nasceu-nos um menino",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Jdhp6ll8U3E",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-072",
    "videoId": "AeLDbceHtbs",
    "title": "567 - Oh! noite de amor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=AeLDbceHtbs",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-073",
    "videoId": "Yyy3QngqtQo",
    "title": "566 - Pastores, folgai!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Yyy3QngqtQo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-074",
    "videoId": "7hZcq8GFoPo",
    "title": "565 - Feliz Natal!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=7hZcq8GFoPo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-075",
    "videoId": "-9fN6rO7Ffs",
    "title": "564 - Três reis magos do Oriente a sós",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=-9fN6rO7Ffs",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-076",
    "videoId": "wba6oKReBkA",
    "title": "563 - Ó bom Jesus, Menino-Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=wba6oKReBkA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-077",
    "videoId": "FieHi15ERHQ",
    "title": "562 - Nasceu Jesus, nasceu Jesus!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FieHi15ERHQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-078",
    "videoId": "ah_bxXvoC_A",
    "title": "561 - Meu bom pinheiro de Natal",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=ah_bxXvoC_A",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-079",
    "videoId": "KNIaC084Nb0",
    "title": "560 - Noite feliz!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=KNIaC084Nb0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-080",
    "videoId": "rhwN7nvWq_o",
    "title": "559 - Em linda noite",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=rhwN7nvWq_o",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-081",
    "videoId": "3B038LSK8aA",
    "title": "558 - Linda festa das crianças",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=3B038LSK8aA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-082",
    "videoId": "SaO_WS7KJ54",
    "title": "557 - Anjos santos a cantar",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=SaO_WS7KJ54",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-083",
    "videoId": "pV-xscpmpW8",
    "title": "556 - Jesus menino hoje nasceu",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=pV-xscpmpW8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-084",
    "videoId": "KtGci7Jz--M",
    "title": "555 - Oh! vinde, meninos",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=KtGci7Jz--M",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-085",
    "videoId": "AwbAmDPvWh0",
    "title": "554 - Eis! um anjo proclamou",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=AwbAmDPvWh0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-086",
    "videoId": "aFm2cOViGy4",
    "title": "545 - Estando nós a vigiar",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=aFm2cOViGy4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-087",
    "videoId": "Yw5teiOkh5k",
    "title": "544 - Natal é festa linda!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Yw5teiOkh5k",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-088",
    "videoId": "0zzExNDaBSM",
    "title": "548 - Anjos, vindos de Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=0zzExNDaBSM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-089",
    "videoId": "FL9NZTTo59s",
    "title": "553 - Volta sempre ao mundo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FL9NZTTo59s",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-090",
    "videoId": "_KLJhT5a7mg",
    "title": "552 - Soam tão meigos os sinos",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=_KLJhT5a7mg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-091",
    "videoId": "_jX1neMFDkk",
    "title": "546 - Quem é o menino a repousar",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=_jX1neMFDkk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-092",
    "videoId": "dUt_zid81Z8",
    "title": "551 - Folgai, meus amados",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=dUt_zid81Z8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-093",
    "videoId": "rsxAoHgPoZg",
    "title": "549 - Ó tempo santo de Natal",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=rsxAoHgPoZg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-094",
    "videoId": "veziuZhX7H0",
    "title": "550 - Deus tem amado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=veziuZhX7H0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-095",
    "videoId": "voQWrOZDsSI",
    "title": "547 - Quero ir com os pastores",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=voQWrOZDsSI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "natal"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-096",
    "videoId": "xYWMlVdA8lE",
    "title": "HL 63 - Ó Rei de toda a glória",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=xYWMlVdA8lE",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-097",
    "videoId": "VOMx4LVKpCo",
    "title": "HL 64 - Luz do mundo, Jesus Cristo",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 1",
    "url": "https://www.youtube.com/watch?v=VOMx4LVKpCo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-098",
    "videoId": "c8l152qw1EA",
    "title": "HL 64 - Luz do mundo, Jesus Cristo",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 2",
    "url": "https://www.youtube.com/watch?v=c8l152qw1EA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-099",
    "videoId": "LKTFpsW7AsQ",
    "title": "HL 65 - Levanta-se e reluze",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 1",
    "url": "https://www.youtube.com/watch?v=LKTFpsW7AsQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-100",
    "videoId": "3jkfgXMWpJI",
    "title": "HL 65 - Levanta-se e reluze",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 2",
    "url": "https://www.youtube.com/watch?v=3jkfgXMWpJI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-101",
    "videoId": "-2ejODg5Qbw",
    "title": "HL 66 - A Estrela-d'alva um novo dia",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=-2ejODg5Qbw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-102",
    "videoId": "VYRDHok1U2c",
    "title": "HL 67 - Radiante, a Estrela-d'alva traz",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 1",
    "url": "https://www.youtube.com/watch?v=VYRDHok1U2c",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-103",
    "videoId": "TIJStE54Hag",
    "title": "HL 67 - Radiante, a Estrela-d'alva traz",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 2",
    "url": "https://www.youtube.com/watch?v=TIJStE54Hag",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-104",
    "videoId": "LlUkfAl0EME",
    "title": "HL 68 - Não há nome tão sublime",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=LlUkfAl0EME",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-105",
    "videoId": "FgaTGwWfIy4",
    "title": "HL 69 - Como outrora, com prazer",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FgaTGwWfIy4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-106",
    "videoId": "4FEaSp6K7vQ",
    "title": "HL 70 - Louvai a Deus de coração",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=4FEaSp6K7vQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-107",
    "videoId": "5MMtNUAuEsM",
    "title": "HL 71 - Meu coração te oferto",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=5MMtNUAuEsM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-108",
    "videoId": "bktVFsuMSTM",
    "title": "HL 72 - Ó santa Luz de Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=bktVFsuMSTM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-109",
    "videoId": "-Mm1yswGE40",
    "title": "HL 73 - De Belém, formosa estrela",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=-Mm1yswGE40",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-110",
    "videoId": "eyYE2yx_oTo",
    "title": "HL 74 - Visão de glória singular",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=eyYE2yx_oTo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-111",
    "videoId": "iXLT37GCfFA",
    "title": "HL 59 - Agradecemos-te, ó Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=iXLT37GCfFA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-112",
    "videoId": "ctrFy2NTUSU",
    "title": "HL 60 - Senhor de todos é Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=ctrFy2NTUSU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-113",
    "videoId": "GRPQR83bBBo",
    "title": "HL 61 - Tem a terra mil encantos",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=GRPQR83bBBo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-114",
    "videoId": "mwPuHIwEOqI",
    "title": "HL 62 - Com graça e com infindo amor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=mwPuHIwEOqI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "epifania"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-115",
    "videoId": "XmViypSUQhM",
    "title": "HL 25 - Será verdade que Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=XmViypSUQhM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-116",
    "videoId": "FMGZy-Cdzog",
    "title": "HL 26 - Bom Jesus, tu padeceste",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FMGZy-Cdzog",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-117",
    "videoId": "Sa3EhgDwnDU",
    "title": "HL 27 - Pendurado no madeiro",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Sa3EhgDwnDU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-118",
    "videoId": "-sAAGerL8Ic",
    "title": "HL 28 - Morri na cruz por ti",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=-sAAGerL8Ic",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-119",
    "videoId": "tcehXCzoo20",
    "title": "HL 29 - Hosana, hei!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=tcehXCzoo20",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-120",
    "videoId": "B8OsrK-fPIQ",
    "title": "HL 32 - Aos pés da cruz de Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=B8OsrK-fPIQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-121",
    "videoId": "Nf8IPLcBBZ0",
    "title": "HL 33 - Corre uma fonte divinal",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Nf8IPLcBBZ0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-122",
    "videoId": "oTsrXhJwHmw",
    "title": "HL 34 - Contemplai na cruz pregado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=oTsrXhJwHmw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-123",
    "videoId": "cP388PXrc3k",
    "title": "HL 35 - Você sabe quem morreu?",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=cP388PXrc3k",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "quaresma",
      "semana_santa"
    ],
    "moments": [
      "confissao",
      "consagracao"
    ]
  },
  {
    "id": "hino-124",
    "videoId": "vRWyCBvsJRY",
    "title": "HL 99 - Vinde, vós, fiéis, cantai",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=vRWyCBvsJRY",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-125",
    "videoId": "3QhHV_wgJpo",
    "title": "HL 100 - Linda Páscoa do Senhor!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=3QhHV_wgJpo",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-126",
    "videoId": "3f11FuZN52Q",
    "title": "HL 101 - Ó coração contente",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=3f11FuZN52Q",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-127",
    "videoId": "WHxZcwYwokg",
    "title": "HL 102 - Ressurgiu da morte",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=WHxZcwYwokg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-128",
    "videoId": "_99kQC8aeTY",
    "title": "HL 103 - Meu Jesus ressuscitou!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=_99kQC8aeTY",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-129",
    "videoId": "xOiuxCe2vYM",
    "title": "HL 104 - Com alegria e com fervor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=xOiuxCe2vYM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-130",
    "videoId": "cfuK2pym-B4",
    "title": "HL 105 - Ó grande Herói, Senhor Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=cfuK2pym-B4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-131",
    "videoId": "JYNN3lEp2Qk",
    "title": "HL 106 - Sei que vive o Redentor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=JYNN3lEp2Qk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-132",
    "videoId": "Xg8i2uLbq-0",
    "title": "HL 107 - Findou-se a luta de Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Xg8i2uLbq-0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-133",
    "videoId": "5h9isAFCUgc",
    "title": "HL 108 - Anjo em glória aparecendo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=5h9isAFCUgc",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-134",
    "videoId": "kmWCpJ5o4NQ",
    "title": "HL 110 - Alegres, vinde aqui cantar",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=kmWCpJ5o4NQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-135",
    "videoId": "kzGR7Pyw8ZI",
    "title": "HL 111 - Vitorioso ressurgiu",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=kzGR7Pyw8ZI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-136",
    "videoId": "Bi_qZXdYMTU",
    "title": "HL 112 - Na luz da madrugada",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Bi_qZXdYMTU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-137",
    "videoId": "Rt8G6cA0wqU",
    "title": "HL 113 - O Salvador ressuscitou",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Rt8G6cA0wqU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-138",
    "videoId": "H-b__QATtVE",
    "title": "HL 114 - Cristo já ressurgiu",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=H-b__QATtVE",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-139",
    "videoId": "08xLmHx1juY",
    "title": "HL 115 - Louvai ao grande Deus no céu",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=08xLmHx1juY",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-140",
    "videoId": "wFzsYcB6Tz8",
    "title": "HL 116 - Aleluia! A ti, Jeová",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=wFzsYcB6Tz8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-141",
    "videoId": "pQR4swTv8pg",
    "title": "HL 117 - Ressurgiu Jesus Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=pQR4swTv8pg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-142",
    "videoId": "Bl_tKjjYpx0",
    "title": "HL 119 - Cristo, o Senhor, eis ressuscitou",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Bl_tKjjYpx0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-143",
    "videoId": "LHeuD8VOnWM",
    "title": "HL 120 - Vinde, ó fiéis, vinde, exultai",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=LHeuD8VOnWM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-144",
    "videoId": "X6uMskjaL5c",
    "title": "HL 121 - Aleluia! Cristo amado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=X6uMskjaL5c",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-145",
    "videoId": "U5X20r58af4",
    "title": "HL 122 - A Cristo coroai",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=U5X20r58af4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pascoa"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-146",
    "videoId": "kNHpYQUx0bs",
    "title": "Hinário Novo Cântico, Hino 280 \"Ascensão\" (Igreja Presbiteriana Peniel; 3:11)",
    "origin": "Hinário Novo Cântico (IPB) · Igreja Presbiteriana Peniel",
    "url": "https://www.youtube.com/watch?v=kNHpYQUx0bs",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "ascensao"
    ],
    "moments": [
      "louvor",
      "invocacao"
    ]
  },
  {
    "id": "hino-147",
    "videoId": "FIzYTMAOdFQ",
    "title": "HL 48 - Santo Espírito, enche a minha vida",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FIzYTMAOdFQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-148",
    "videoId": "4vUZmRaCbZ0",
    "title": "HL 49 - Vem, Espírito divino",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=4vUZmRaCbZ0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-149",
    "videoId": "VEmzAjTM6GI",
    "title": "HL 50 - Acende fogo, ó Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=VEmzAjTM6GI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-150",
    "videoId": "iMnlBGM7R7w",
    "title": "HL 51 - O Espírito de Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=iMnlBGM7R7w",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-151",
    "videoId": "idHH8bm0sYA",
    "title": "HL 52 - Oh! Vem, Espírito de amor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=idHH8bm0sYA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "pentecostes"
    ],
    "moments": [
      "invocacao",
      "consagracao"
    ]
  },
  {
    "id": "hino-152",
    "videoId": "BDnqtduE_Sc",
    "title": "HL 159 - Estar contigo eu quero",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=BDnqtduE_Sc",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-153",
    "videoId": "AhbIrhS80pk",
    "title": "HL 145 - Em unidade és três, ó Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=AhbIrhS80pk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-154",
    "videoId": "J2IwnrLW0DM",
    "title": "HL 146 - Santo! Santo! Santo!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=J2IwnrLW0DM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-155",
    "videoId": "kjnqBhxNl0s",
    "title": "HL 147 - Grande Deus, Senhor do mundo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=kjnqBhxNl0s",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-156",
    "videoId": "pZbwH07EfTc",
    "title": "HL 148 - Trindade santa e sem igual",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=pZbwH07EfTc",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-157",
    "videoId": "hKiLeyf_mRQ",
    "title": "HL 149 - A ti, Senhor, cantar queremos",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=hKiLeyf_mRQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-158",
    "videoId": "zuUZT9A_100",
    "title": "HL 150 - Dai graças ao Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=zuUZT9A_100",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-159",
    "videoId": "Zr0yhANucF0",
    "title": "HL 151 - Deus, o Todo-poderoso",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=Zr0yhANucF0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-160",
    "videoId": "4t9lWcIpO6Y",
    "title": "HL 152 - Grande Deus, o teu louvor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=4t9lWcIpO6Y",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-161",
    "videoId": "4tp2rjqIL58",
    "title": "HL 153 - Ó Santíssima Trindade",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=4tp2rjqIL58",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-162",
    "videoId": "MPQ9EMruPJI",
    "title": "HL 154 - Santo és tu, Senhor!",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=MPQ9EMruPJI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-163",
    "videoId": "5TVsX9bz_g4",
    "title": "HL 155 - Vem, ó Todo-Poderoso",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=5TVsX9bz_g4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-164",
    "videoId": "RKatyKUmAOU",
    "title": "HL 156 - Ao trono majestoso",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=RKatyKUmAOU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-165",
    "videoId": "TYjia17vyBQ",
    "title": "HL 157 - Oh! vem, eterno Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=TYjia17vyBQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-166",
    "videoId": "P9UUUIY2NTg",
    "title": "HL 158 - Santíssima Trindade",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=P9UUUIY2NTg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-167",
    "videoId": "kTvOk778C2s",
    "title": "HL 160 - Eterno Criador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=kTvOk778C2s",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-168",
    "videoId": "FeiKbtWLmpA",
    "title": "HL 161 - Amado Pai Celeste",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FeiKbtWLmpA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "trindade"
    ],
    "moments": [
      "invocacao",
      "louvor"
    ]
  },
  {
    "id": "hino-169",
    "videoId": "TgZFjCQYJ7w",
    "title": "HL 354 - Fiel Senhor, bondoso Deus",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 2",
    "url": "https://www.youtube.com/watch?v=TgZFjCQYJ7w",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-170",
    "videoId": "7VxnGJsy2Mc",
    "title": "HL 364 - Vem a Cristo, vem agora",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=7VxnGJsy2Mc",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-171",
    "videoId": "NQM-z5OK0kM",
    "title": "HL 363 - Tem compaixão de mim, Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=NQM-z5OK0kM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-172",
    "videoId": "7jR8tiqx1pk",
    "title": "HL 361 - Dirijo a ti, meu grande Rei",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=7jR8tiqx1pk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-173",
    "videoId": "jqKgl8PgvfA",
    "title": "HL 360 - Para onde fugirei",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=jqKgl8PgvfA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-174",
    "videoId": "ltpsTsir630",
    "title": "HL 359 - Do fundo abismo clamo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=ltpsTsir630",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-175",
    "videoId": "57f9aevd8RY",
    "title": "HL 358 - A ti, Senhor, eu clamo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=57f9aevd8RY",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-176",
    "videoId": "kNpWkrcGikU",
    "title": "HL 357 - Pai celeste, aos teus amados",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=kNpWkrcGikU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-177",
    "videoId": "lzwoQbVvGrw",
    "title": "HL 356 - Pobre homem, cheio de pecado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=lzwoQbVvGrw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-178",
    "videoId": "qZKtHRkstGI",
    "title": "HL 355 - Cristo aceita o pecador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=qZKtHRkstGI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-179",
    "videoId": "BJWyztY_sd0",
    "title": "HL 351 - Eu busco sem cessar",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=BJWyztY_sd0",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-180",
    "videoId": "FHoyRNJSyMU",
    "title": "HL 350 - Refúgio dás ao pecador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FHoyRNJSyMU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-181",
    "videoId": "dwOJOczGGCg",
    "title": "HL 349 - Das profundezas clamo, ó Deus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=dwOJOczGGCg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-182",
    "videoId": "iO4iuoa9J-A",
    "title": "HL 348 - De pecados carregado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=iO4iuoa9J-A",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-183",
    "videoId": "wJdAMktFWLs",
    "title": "HL 347 - Tal como estou, tão pecador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=wJdAMktFWLs",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-184",
    "videoId": "bTH6ShJyLC4",
    "title": "HL 346 - De ti, Senhor, careço",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=bTH6ShJyLC4",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-185",
    "videoId": "PdtxzQjzZDA",
    "title": "HL 345 - Abismado em meu pecado",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=PdtxzQjzZDA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-186",
    "videoId": "BXFVZ7xwR6A",
    "title": "HL 344 - Meu coração, ó Deus, torna puro",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=BXFVZ7xwR6A",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-187",
    "videoId": "S20GN57chBA",
    "title": "HL 343 - Rendemos graças, ó Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=S20GN57chBA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-188",
    "videoId": "0T_Pd_ZJ1PU",
    "title": "HL 342 - Estrela da alva, Cristo Jesus",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=0T_Pd_ZJ1PU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-189",
    "videoId": "wCEdjtX2DMM",
    "title": "HL 354 - Fiel Senhor, bondoso Deus",
    "origin": "Hinário Luterano (Toda IELB canta!) · Melodia 1",
    "url": "https://www.youtube.com/watch?v=wCEdjtX2DMM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-190",
    "videoId": "78c1fGDKmv8",
    "title": "HL 353 - Ó meu Senhor, que grande dor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=78c1fGDKmv8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-191",
    "videoId": "l4sN74vJbqg",
    "title": "HL 352 - Senhor Jesus, eu busco a ti",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=l4sN74vJbqg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "confissao",
      "perdao"
    ]
  },
  {
    "id": "hino-192",
    "videoId": "z7vVX_loKmI",
    "title": "HL 412 - A minha fé, Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=z7vVX_loKmI",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-193",
    "videoId": "DP7HidV4Ndw",
    "title": "HL 442 - Por amor do mediador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=DP7HidV4Ndw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-194",
    "videoId": "uw92NYpsOhQ",
    "title": "HL 514 - Reino encantador",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=uw92NYpsOhQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-195",
    "videoId": "FaYSzf_LQUU",
    "title": "HL 515 - Tão pequenino, neste chão",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=FaYSzf_LQUU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-196",
    "videoId": "A74hbhUX-l8",
    "title": "HL 516 - Nosso irmão adormecido",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=A74hbhUX-l8",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-197",
    "videoId": "G_GqzRIfh3E",
    "title": "HL 517 - Meu Deus, bem sei que a morte",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=G_GqzRIfh3E",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-198",
    "videoId": "ZkpIDpQVxiU",
    "title": "HL 518 - Este mundo deixaremos",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=ZkpIDpQVxiU",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-199",
    "videoId": "hRFrvZh9UTM",
    "title": "HL 519 - Não sei minha hora derradeira",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=hRFrvZh9UTM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-200",
    "videoId": "3ty2RlUbogk",
    "title": "HL 520 - O meu viver é Cristo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=3ty2RlUbogk",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-201",
    "videoId": "MF5exx0aaoQ",
    "title": "HL 521 - Por que estarei aflito?",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=MF5exx0aaoQ",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-202",
    "videoId": "W2mR5UVomBw",
    "title": "HL 522 - Em Cristo irei adormecer",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=W2mR5UVomBw",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-203",
    "videoId": "5v91y0HmUCM",
    "title": "HL 523 - Dormindo no Senhor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=5v91y0HmUCM",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-204",
    "videoId": "rcM_0j2Vf1c",
    "title": "HL 524 - Desabrochei qual linda flor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=rcM_0j2Vf1c",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-205",
    "videoId": "QS3hvMrb-kg",
    "title": "HL 525 - No dia em que meu fim vier",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=QS3hvMrb-kg",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-206",
    "videoId": "lRMpw8iyQpA",
    "title": "HL 526 - Sei que vive o Redentor",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=lRMpw8iyQpA",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-207",
    "videoId": "h4Wbrux7YOY",
    "title": "HL 527 - Adeus! assim eu clamo",
    "origin": "Hinário Luterano (Toda IELB canta!)",
    "url": "https://www.youtube.com/watch?v=h4Wbrux7YOY",
    "fonte": "hinos-por-epoca-hinario-luterano.md",
    "seasons": [
      "comum"
    ],
    "moments": [
      "consolo"
    ],
    "funeralOnly": true
  },
  {
    "id": "hino-208",
    "videoId": "dwjapUSJvt8",
    "title": "hino 226 a historia de cristo",
    "origin": "HINOS PRESBITERIANOS — Advento",
    "url": "https://www.youtube.com/watch?v=dwjapUSJvt8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["advento"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-209",
    "videoId": "n09lRyF-2sc",
    "title": "hino 227 a velha historia",
    "origin": "HINOS PRESBITERIANOS — Advento",
    "url": "https://www.youtube.com/watch?v=n09lRyF-2sc",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["advento"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-210",
    "videoId": "XWNgV_-XJaI",
    "title": "hino 228 de Deus o ungido",
    "origin": "HINOS PRESBITERIANOS — Advento",
    "url": "https://www.youtube.com/watch?v=XWNgV_-XJaI",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["advento"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-211",
    "videoId": "GwXtjoPwBqU",
    "title": "229 boas novas",
    "origin": "HINOS PRESBITERIANOS — Advento",
    "url": "https://www.youtube.com/watch?v=GwXtjoPwBqU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["advento"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-212",
    "videoId": "XZ-4-5PwknY",
    "title": "hino 230 adoraçao",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=XZ-4-5PwknY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-213",
    "videoId": "b50KogLT37w",
    "title": "hino 231 o primeiro natal",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=b50KogLT37w",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-214",
    "videoId": "6dm7Skz4XuY",
    "title": "hino 232 pquena vila de belem",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=6dm7Skz4XuY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-215",
    "videoId": "7aBOPENpicU",
    "title": "hino 233 os pastores no campo",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=7aBOPENpicU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-216",
    "videoId": "XNwYVA_NiWE",
    "title": "hino 234 um pequeno a repousar",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=XNwYVA_NiWE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-217",
    "videoId": "xMDQQzD1ino",
    "title": "hino 235 o anjo da paz",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=xMDQQzD1ino",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-218",
    "videoId": "Tv4oCOcdel4",
    "title": "hino 236 em linda noite",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=Tv4oCOcdel4",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-219",
    "videoId": "DAE9HE6-HjU",
    "title": "hino 237 jesus nasceu",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=DAE9HE6-HjU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-220",
    "videoId": "EPkZLuFLCXE",
    "title": "hino 238 novas de amor",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=EPkZLuFLCXE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-221",
    "videoId": "bU5yKR6gBFA",
    "title": "hino 239 nasce jesus",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=bU5yKR6gBFA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-222",
    "videoId": "TdyCoZejSkU",
    "title": "hino 240 louvor angelical",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=TdyCoZejSkU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-223",
    "videoId": "AhljnKj47Eg",
    "title": "hino 241 o nascimento de jesus",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=AhljnKj47Eg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-224",
    "videoId": "uVRMDcYcLN8",
    "title": "hino 242 os anjos e o natal",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=uVRMDcYcLN8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-225",
    "videoId": "ra2EIdK64NM",
    "title": "hino 243 noite de paz",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=ra2EIdK64NM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-226",
    "videoId": "ZDgjgAdZLAo",
    "title": "hino 244 mensagem aos pastores",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=ZDgjgAdZLAo",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-227",
    "videoId": "cPKjTDGU9lM",
    "title": "hino 245 homens sabios e de bem",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=cPKjTDGU9lM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-228",
    "videoId": "wynszSZF9IM",
    "title": "hino 246 jesus o messias",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=wynszSZF9IM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-229",
    "videoId": "n810LtPEdkU",
    "title": "hino 247 estrela cintilante",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=n810LtPEdkU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-230",
    "videoId": "b29GHm4NeVY",
    "title": "hino 248 no humilde presepio",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=b29GHm4NeVY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-231",
    "videoId": "OBF3OFtDwHg",
    "title": "hino 249 na manjedoura",
    "origin": "HINOS PRESBITERIANOS — Natal",
    "url": "https://www.youtube.com/watch?v=OBF3OFtDwHg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-232",
    "videoId": "EBBUyEKynl8",
    "title": "hino 252 pao da vida pao dos ceus",
    "origin": "HINOS PRESBITERIANOS — Quinta-feira Santa",
    "url": "https://www.youtube.com/watch?v=EBBUyEKynl8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-233",
    "videoId": "qBFRfhtwLMk",
    "title": "hino 253 luz do mundo JESUS CRISTO",
    "origin": "HINOS PRESBITERIANOS — Epifania",
    "url": "https://www.youtube.com/watch?v=qBFRfhtwLMk",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["epifania"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-234",
    "videoId": "4B4ZTOZLQj8",
    "title": "hino 257 hosana!hosana!hosana1",
    "origin": "HINOS PRESBITERIANOS — Ramos",
    "url": "https://www.youtube.com/watch?v=4B4ZTOZLQj8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-235",
    "videoId": "6guscvU3SJA",
    "title": "hino 258 caminha em majestade e vai",
    "origin": "HINOS PRESBITERIANOS — Ramos",
    "url": "https://www.youtube.com/watch?v=6guscvU3SJA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-236",
    "videoId": "lhMpJ2pDRJE",
    "title": "hino 259 a ti hosana e gloria",
    "origin": "HINOS PRESBITERIANOS — Ramos",
    "url": "https://www.youtube.com/watch?v=lhMpJ2pDRJE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-237",
    "videoId": "PjB34DPu5PA",
    "title": "hino 260 amor,que por amor desceste",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=PjB34DPu5PA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-238",
    "videoId": "525gEEGkyWw",
    "title": "hino 261 mui longe o monte verde esta",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=525gEEGkyWw",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-239",
    "videoId": "ZeN6Gi2iFSw",
    "title": "hino 262 ao contemplar a tua cruz",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=ZeN6Gi2iFSw",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-240",
    "videoId": "q54DSOKfZVQ",
    "title": "hino 263 na cruz de jesus cristo",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=q54DSOKfZVQ",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-241",
    "videoId": "gaBX25mDJjc",
    "title": "hino 264 oh!fronte ensanguentada",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=gaBX25mDJjc",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-242",
    "videoId": "MFVqLNFRoC0",
    "title": "hino 265 que agonia dolorosa",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=MFVqLNFRoC0",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-243",
    "videoId": "ElN8U5MsI9M",
    "title": "hino 266 rude cruz se eregiu",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=ElN8U5MsI9M",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-244",
    "videoId": "BFDdI9sRbX8",
    "title": "hino 267 oh!que precioso sangue",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=BFDdI9sRbX8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-245",
    "videoId": "ylu8FXGb2CY",
    "title": "hino 268 pendurado no madeiro",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=ylu8FXGb2CY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-246",
    "videoId": "eFpKMP-WPB0",
    "title": "hino 269 seja bendito o cordeiro",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=eFpKMP-WPB0",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-247",
    "videoId": "VpOry56bxe0",
    "title": "hino 270 morri na cruz por ti",
    "origin": "HINOS PRESBITERIANOS — Semana Santa",
    "url": "https://www.youtube.com/watch?v=VpOry56bxe0",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["semana_santa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-248",
    "videoId": "Qaf8LlcDJt0",
    "title": "hino 271 aleluias!aleluia!aleluia! o filhos",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=Qaf8LlcDJt0",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-249",
    "videoId": "uExpzF-dO0c",
    "title": "hino 272 cristo ja ressucitou ! aleluia",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=uExpzF-dO0c",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-250",
    "videoId": "k5oZMihXwxU",
    "title": "hino 273 hj nos lembramos da ressurreiçao",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=k5oZMihXwxU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-251",
    "videoId": "mlzU4_TsqrM",
    "title": "hino 274 eis morto o salvador",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=mlzU4_TsqrM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-252",
    "videoId": "4qVsVzcf9A4",
    "title": "hino 275 cristo venceu",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=4qVsVzcf9A4",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-253",
    "videoId": "81yYWJ1lJUQ",
    "title": "hino 276 vinde vos fieis cantai",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=81yYWJ1lJUQ",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-254",
    "videoId": "CusrD9HNsRM",
    "title": "hino 277 cristo vive! ressucitou de entre os mortos",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=CusrD9HNsRM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-255",
    "videoId": "3OPB0BMuNWs",
    "title": "hino 278 aleluiA!ALELUIA!aleluia ! findou",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=3OPB0BMuNWs",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-256",
    "videoId": "lYmo1ub2flU",
    "title": "hino 279 o dia triunfal raiou",
    "origin": "HINOS PRESBITERIANOS — Páscoa",
    "url": "https://www.youtube.com/watch?v=lYmo1ub2flU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pascoa"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-257",
    "videoId": "jlbUK1Q1NvA",
    "title": "hino 280 subsiste ao ceu ,triunfador",
    "origin": "HINOS PRESBITERIANOS — Ascensão",
    "url": "https://www.youtube.com/watch?v=jlbUK1Q1NvA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["ascensao"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-258",
    "videoId": "U4icVZm5zoc",
    "title": "hino 281 aleluia ! TRIUNFANTE PARA O CEU JESUS SUBIU",
    "origin": "HINOS PRESBITERIANOS — Ascensão",
    "url": "https://www.youtube.com/watch?v=U4icVZm5zoc",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["ascensao"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-259",
    "videoId": "Vz0ZydD3lzQ",
    "title": "hino 282 disse jesus ide por todo o mundo",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=Vz0ZydD3lzQ",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-260",
    "videoId": "JCa8ZL33QLo",
    "title": "hino 283 avançai! avançai! derramai essa luz",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=JCa8ZL33QLo",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-261",
    "videoId": "6v_Rfv3jBlI",
    "title": "hino 284 nem sempre sera para onde eu quiser",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=6v_Rfv3jBlI",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-262",
    "videoId": "Gu0tWJIHaFE",
    "title": "hino 285 do vasto mato grosso",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=Gu0tWJIHaFE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-263",
    "videoId": "My2NdwzZYvM",
    "title": "hino 286 ceifeiros somos nos fieis",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=My2NdwzZYvM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-264",
    "videoId": "HdUubK1EEbo",
    "title": "hino 287 e tempo!e tempo!o mestre esta chamando ja",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=HdUubK1EEbo",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-265",
    "videoId": "PN3IhD7gQcs",
    "title": "hino 288 sou forasteiro aqui",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=PN3IhD7gQcs",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-266",
    "videoId": "OiUjfK0yEsg",
    "title": "hino 289 eis os milhoes que em trevas tao medonhas",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (primeira lista)",
    "url": "https://www.youtube.com/watch?v=OiUjfK0yEsg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-267",
    "videoId": "LnxLdoY4e6U",
    "title": "hino 290 jesus ja vem o grande salvador",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=LnxLdoY4e6U",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-268",
    "videoId": "CoCHgctqM8g",
    "title": "hino 291 entre nuvens multicores",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=CoCHgctqM8g",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-269",
    "videoId": "DaJzSRNk0o8",
    "title": "hino 292 como foi para o ceu",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=DaJzSRNk0o8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-270",
    "videoId": "azA0_lwmrDA",
    "title": "hino 293 vinde,o cristaos,regozijai",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=azA0_lwmrDA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-271",
    "videoId": "ltp_jDFgiqg",
    "title": "hino 294 breve o senhor,em esplendor",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=ltp_jDFgiqg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-272",
    "videoId": "XRMWijc4QF4",
    "title": "hino 295 sobre nuvem fulgurante",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=XRMWijc4QF4",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-273",
    "videoId": "lYDgim-DSSk",
    "title": "hino 296 cristo em breve do ceu vira",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=lYDgim-DSSk",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-274",
    "videoId": "uvl7RFg4aYo",
    "title": "hino 297 quando la do ceu descendo",
    "origin": "HINOS PRESBITERIANOS — Cristo Rei do Universo",
    "url": "https://www.youtube.com/watch?v=uvl7RFg4aYo",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-275",
    "videoId": "RVZi_oxuIEs",
    "title": "hino 298 da igreja o fundamento",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=RVZi_oxuIEs",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-276",
    "videoId": "t_tULnluuYw",
    "title": "hino 299 fortalece a tua igreja",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=t_tULnluuYw",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-277",
    "videoId": "wx_X_V6daro",
    "title": "hino 300 hino para resgatar a igreja",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=wx_X_V6daro",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-278",
    "videoId": "SibS7yu1hdU",
    "title": "hino 301 igreja do senhor proclama com fervor",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=SibS7yu1hdU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-279",
    "videoId": "ty9diu0YJeg",
    "title": "hino 302 povoam as cidades",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=ty9diu0YJeg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-280",
    "videoId": "jmjt15ZhsNU",
    "title": "hino 303 um pendao real vos entregou o rei",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=jmjt15ZhsNU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-281",
    "videoId": "3kj22P7gtIE",
    "title": "hino 304 a voz do evangelho",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=3kj22P7gtIE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-282",
    "videoId": "DVYkwXjjjp0",
    "title": "hino 305 quem ouvir as novas devem proclamar",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=DVYkwXjjjp0",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-283",
    "videoId": "Cr92SfR7Plg",
    "title": "hino 306 erguei vos cristaos",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=Cr92SfR7Plg",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-284",
    "videoId": "dWEDt9PXCFI",
    "title": "hino 307 erga se o estandarte",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=dWEDt9PXCFI",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-285",
    "videoId": "W_DuEYbH9Gk",
    "title": "hino 308 nas tormentas dessa vida",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=W_DuEYbH9Gk",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-286",
    "videoId": "tVvSPRX20Q8",
    "title": "hino 309 proclamai que jesus cristo e senhor e rei",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=tVvSPRX20Q8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-287",
    "videoId": "WT8nWdEoNKw",
    "title": "hino 310 de deus o eterna igreja",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=WT8nWdEoNKw",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-288",
    "videoId": "sfTwmoJJM8w",
    "title": "hino 311 avante o crentes 1 musica",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=sfTwmoJJM8w",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-289",
    "videoId": "8gRJ9KXvHeQ",
    "title": "hino 311 avante o crente 2 musica",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=8gRJ9KXvHeQ",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-290",
    "videoId": "qXFHM0YXiTs",
    "title": "hino 312 ha trabalho certo para ti cristao",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=qXFHM0YXiTs",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-291",
    "videoId": "-xO18h6NQAQ",
    "title": "hino 313 quem de cristo ao lado agora quer andar",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=-xO18h6NQAQ",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-292",
    "videoId": "1nt07bVOn6s",
    "title": "hino 314 ouve! a voz divina clama",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=1nt07bVOn6s",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-293",
    "videoId": "smImHIsPKQM",
    "title": "hino 315 vamos nos trabalhar,somos servos de DEUS",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=smImHIsPKQM",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-294",
    "videoId": "3D9OOxveh0k",
    "title": "hino 316 os seus intentos cumpre DEUS",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=3D9OOxveh0k",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-295",
    "videoId": "29fAAtVZTxU",
    "title": "hino 317 eia,crentes destemidos",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=29fAAtVZTxU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-296",
    "videoId": "4Ns3vdft65I",
    "title": "hino 318 ceifeiros da seara santa",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=4Ns3vdft65I",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-297",
    "videoId": "hLFQx0cx5VE",
    "title": "hino 319 eis marchamos para aquele bom pais",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=hLFQx0cx5VE",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-298",
    "videoId": "jFiiR0UTK-Y",
    "title": "hino 320 nao somente ao se fazer trabalho singular",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=jFiiR0UTK-Y",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-299",
    "videoId": "HhMkv37w-to",
    "title": "hino 321 maos ao trabalho jovens",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=HhMkv37w-to",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-300",
    "videoId": "YGlh_s6WeeA",
    "title": "hino 336 eu perdido pecador",
    "origin": "HINOS PRESBITERIANOS — Tempo Comum (segunda lista)",
    "url": "https://www.youtube.com/watch?v=YGlh_s6WeeA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-301",
    "videoId": "oFm8UUMLFXA",
    "title": "hino 349 hoje e o dia do senhor",
    "origin": "HINOS PRESBITERIANOS — Nas manhãs de domingo",
    "url": "https://www.youtube.com/watch?v=oFm8UUMLFXA",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-302",
    "videoId": "arBqTDO9tbI",
    "title": "hino 373 rompe a aurora! vai",
    "origin": "HINOS PRESBITERIANOS — Todo Ano Novo",
    "url": "https://www.youtube.com/watch?v=arBqTDO9tbI",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["natal", "comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-303",
    "videoId": "-ZiPClh-Zcw",
    "title": "hino 376 divino salvador",
    "origin": "HINOS PRESBITERIANOS — 7 de setembro",
    "url": "https://www.youtube.com/watch?v=-ZiPClh-Zcw",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-304",
    "videoId": "BObeabdpIaY",
    "title": "hino 378 por nossa patria oramos",
    "origin": "HINOS PRESBITERIANOS — 7 de setembro",
    "url": "https://www.youtube.com/watch?v=BObeabdpIaY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-305",
    "videoId": "ht1-Wh5rSx8",
    "title": "hino 81 suplica ao espirito santo",
    "origin": "HINOS PRESBITERIANOS — Pentecostes",
    "url": "https://www.youtube.com/watch?v=ht1-Wh5rSx8",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pentecostes"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-306",
    "videoId": "qXhgsDT3ChU",
    "title": "hino 82 divino preceptor",
    "origin": "HINOS PRESBITERIANOS — Pentecostes",
    "url": "https://www.youtube.com/watch?v=qXhgsDT3ChU",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pentecostes"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-307",
    "videoId": "waVkFrTgVJY",
    "title": "hino 83 divino instruidor",
    "origin": "HINOS PRESBITERIANOS — Pentecostes",
    "url": "https://www.youtube.com/watch?v=waVkFrTgVJY",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pentecostes"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-308",
    "videoId": "PbUaOXiJU3g",
    "title": "hino 84 santo espirito",
    "origin": "HINOS PRESBITERIANOS — Pentecostes",
    "url": "https://www.youtube.com/watch?v=PbUaOXiJU3g",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pentecostes"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-309",
    "videoId": "JDOF2bUm0yI",
    "title": "hino 86 espirirto do eterno DEUS",
    "origin": "HINOS PRESBITERIANOS — Pentecostes",
    "url": "https://www.youtube.com/watch?v=JDOF2bUm0yI",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["pentecostes"],
    "moments": [
      "louvor",
      "palavra"
    ]
  },
  {
    "id": "hino-310",
    "videoId": "YbMXWWtCths",
    "title": "hino 91 a fes dos antigos",
    "origin": "HINOS PRESBITERIANOS — Todos os Santos",
    "url": "https://www.youtube.com/watch?v=YbMXWWtCths",
    "fonte": "hinos-novos-2026-12-09.md (Fase 5)",
    "seasons": ["comum"],
    "moments": [
      "louvor",
      "palavra"
    ]
  }
];

export const CURATED_HYMN_BY_ID: Record<string, CuratedHymn> = Object.fromEntries(
  CURATED_HYMNS.map((h) => [h.id, h])
);

/**
 * Mapeamento direto para os 14 temas do Guia Devocional de Leituras Bíblicas por Momento.
 * Cada tema recebe um hino individual específico da fonte única sem repetir e sem alterar as leituras.
 */
export const THEMATIC_GUIDE_HYMN_MAP: Record<string, string> = {
  'leitura-tema-1': 'hino-047', // Quando estiver triste — Tarde Te Amei
  'leitura-tema-2': 'hino-029', // Momentos de luto — Mais Perto Quero Estar
  'leitura-tema-3': 'hino-048', // Ansiedade — Tu és Soberano
  'leitura-tema-4': 'hino-044', // Quando estiver irado — Teu Perdão
  'leitura-tema-5': 'hino-045', // Preocupação e medo — Não Temas
  'leitura-tema-6': 'hino-046', // Insônia — Alguém como eu
  'leitura-tema-7': 'hino-158', // Gratidão — HL 150 Dai graças ao Senhor
  'leitura-tema-8': 'hino-027', // Alegria em Deus — Ao Deus Grandioso
  'leitura-tema-9': 'hino-025', // Companhia do Senhor (Salmo 46) — Castelo Forte
  'leitura-tema-10': 'hino-030', // Quando a fé estiver fraca — Ouvi o Salvador Dizer
  'leitura-tema-11': 'hino-040', // Esperança / Fé / Amor / Cura — Quando a Glória
  'leitura-tema-12': 'hino-031', // Confiança em Deus — Confiança em Cristo
  'leitura-tema-13': 'hino-043', // Momentos de cansaço — Semente e Fruto
  'leitura-tema-14': 'hino-036', // Frieza espiritual — Sonda-me, ó Deus (Hino 67)
};
