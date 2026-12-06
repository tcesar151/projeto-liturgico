# Prompt para o Google AI Studio — Fase 2F: Salmos cantados por tempo litúrgico e por ofício (manhã, meio-dia e noite) + coletas

Copie e cole este prompt inteiro no Google AI Studio, com o repositório do projeto aberto / conectado. Não cole só uma parte. Faça tudo em uma única passada — sem pedir outra rodada de diagnóstico, sem devolver lista para aprovar no meio, sem re-simular além da amostra pedida no item 5.

## Contexto

O site é o **Ofício Diário Reformado** — https://projeto-liturgico.vercel.app/ — React 19.0.1 + Vite 8.3.0 + TypeScript + Tailwind CSS v4, navegação por abas em `src/App.tsx` (Hoje, Ofícios, Orações, Salmos, Mais).

O que já funciona e está consolidado — **não mexa**:
- Hinos e cânticos da Fase 2D em `src/data/hymns.ts` (207 hinos novos + 12 marcados como já existentes) e `src/lib/hymnLinks.ts`, com os 13 links antigos preservados com todos os parâmetros (`?list=RD...&start_radio=1`), incluindo os cânticos fixos dos ofícios: “Logo de manhã”, cântico do Meio-Dia e “Oração da noite”.
- O link **“Aprenda a cantar os salmos”** (playlist de salmos cantados) — mesmo lugar, mesmo texto, mesma URL.
- Correções da Fase 1 / 1B: versículos completos dos Salmos, intervalos do Lecionário conforme o RCL (Salmo 80:1-7, 17-19; Salmo 25:1-10), Dia da Bíblia em 13 de dezembro, coletas distintas dos Salmos 100 e 101, Mateus 26:26-28.

---

## PROMPT

Você é um desenvolvedor sênior trabalhando no projeto **Ofício Diário Reformado**.

**Regra número 1: não quebre o que já funciona e não remova nada.** O site hoje carrega corretamente, todas as seções abrem, a busca funciona e o layout em desktop e em celular está aprovado. Qualquer melhoria que quebrar o build, o carregamento, a navegação, ou que apagar / mover / trocar um link ou um texto que já existe, é pior do que a melhoria. **O trabalho desta fase é SOMENTE ACRESCENTAR** — salmos cantados sugeridos — **e corrigir as coletas (item 2E abaixo). Nada mais.**

### 1. Antes de mudar qualquer linha, diagnostique e inventarie — não comece editando

1. Identifique a stack real do repositório, os scripts em `package.json`, a estrutura de pastas, onde ficam os dados (hinos, salmos, coletas, lecionário) e como o site é construído e publicado no Vercel a partir do GitHub. Não assuma caminhos.
2. Localize, com arquivo e rota exatos:
   (a) a página **Hoje** e os **Ofícios** — como o site decide o tempo litúrgico do dia e qual ofício está sendo exibido (manhã, meio-dia, noite e demais);
   (b) o **Lecionário Reformado** — como cada domingo é identificado (ano A/B/C, tempo, semana) e como o Salmo do domingo e os Salmos das leituras diárias são exibidos;
   (c) a página **Salmos** — onde ficam o Plano de 2 meses (mês 1 e mês 2), as Coletas (1–150) e o link “Aprenda a cantar os salmos”;
   (d) onde vivem as **coletas dos Salmos** — arquivo de dados, chave de ligação (número do Salmo) e componente que as exibe;
   (e) a **opção de editar as coletas** — onde ela aparece, qual componente a renderiza e onde a edição é salva (estado local? localStorage?).
3. **Faça o inventário completo de tudo o que JÁ EXISTE, antes de editar, e inclua-o no relatório final.** Liste, um por um: todos os links de hinos e cânticos já no site (título + URL + lugar), o link “Aprenda a cantar os salmos” (lugar + URL), e todos os textos de coletas. **Nenhum deles pode ser removido, substituído, movido de lugar, nem ter título, texto ou URL alterados** — nem para “limpar”, nem para “organizar”, nem porque você achou um vídeo “melhor”. Se um salmo cantado novo for o mesmo que já existe num lugar, mantenha o existente e não duplique. Se um link existente estiver fora do ar, NÃO o remova: sinalize-o nas pendências e deixe-o onde está.
4. Faça um diagnóstico curto, em lista, dizendo onde cada salmo cantado pode entrar, onde a coleta aparece e onde ela sumiu, e qual é a causa de cada problema. Só implemente depois que o diagnóstico estiver pronto.

### 2. Fonte única dos salmos cantados — use SÓ esta playlist, não invente salmo nenhum

Fonte única: a playlist **“Salmos cantados”** — https://youtube.com/playlist?list=PLn_QDQeLguWEqIvqNKkZTyPPvjnW14gqM

A playlist tem 133 vídeos, cerca de 129 faixas analisadas e cerca de 60 salmos distintos, muitos em mais de uma versão. **Ela NÃO tem todos os salmos. Isso é normal e esperado.** Quando o salmo do dia / do domingo / do ofício não estiver na playlist, **não mostre link cantado nenhum** — mostre só o texto do salmo, sem link, e sinalize o salmo como “sem versão cantada na playlist” nas pendências. **Nunca** coloque um salmo de outro tempo, de outro momento ou de outra playlist só para preencher, e **nunca** invente um link do YouTube.

**Escolha UMA versão por salmo por lugar**, nesta preferência, conforme o guia abaixo: prefira as versões da Igreja Presbiteriana Manancial de Natal para o canto congregacional (métricas e curtas); use as do canal Avisita VPC quando precisar de melodias simples; reserve Daniel Lüdtke e Sandro Salmodia para momentos mais meditativos ou para o ensino. Anote a versão escolhida na tabela de mapeamento (item 1.4 da Fase 2D, adaptado aos salmos).

**NÃO use faixas sem número de salmo confirmado.** Deixe de fora, e liste nas pendências como “a confirmar”, sem adivinhar: “Teus Altares” (Grupo Semente; provavelmente Sl 84), “Exaltar-te-ei / Levantai ó portas” (Avisita; provavelmente Sl 145 + Sl 24), “Firme está o meu coração” (provavelmente Sl 108), “Para os Montes Olharei” (provavelmente Sl 121), “O Rei”, “Grande é o Senhor”, “Autoridade e Poder”, “Louvai ao Senhor” (Koinonya), “Bendizei ao Senhor”, as seis faixas de Tarcisio Ferreira (“Coração Puro”, “Confissão”, “Aleluia”, “Escudo”, “Tua Direita”, “Nova Canção”) e os hinos do Hinário Novo Cântico sem salmo indicado. Se o título não trouxer o número do salmo, não use.

**Salmos que FALTAM na playlist — não existem lá, não procure em outro lugar, não invente:** 80, 25, 72, 89, 130, 118, 22, 97, 147, 29, 71, 70, 116, 136, 114, 30, 66, 67, 68, 110, 143, 95, 107, 124, 138, 145, 62, 111, 112, 37. Os mais importantes, por servirem a dois ou mais tempos, são 130, 118, 22 e 80 — liste-os nas pendências como “a adicionar em outra fase, fora desta”, sem tentar incluí-los agora.

**Tabela de mapeamento — monte-a ANTES de implementar e inclua-a no relatório final** (dia / tempo / ofício / momento → salmo → versão escolhida → link direto). Use este guia, que já foi conferido contra a playlist e contra o Lecionário Comum Revisado (RCL, anos A, B e C). Confira os versículos exatos no RCL antes de publicar qualquer intervalo; se um intervalo divergir, use o do RCL e sinalize a divergência.

| Tempo | Salmo do RCL / da tradição | Usar da playlist (versão recomendada) |
|---|---|---|
| Advento | 85, 122, 126 (ano B); 122, 72, 146, 80 (ano A); 25, 80 (ano C); 24 (romano) | Sl 85 Sandro Salmodia; Sl 126 Manancial 126B; Sl 122 Manancial 122B ou Daniel Lüdtke (“Alegrei-me”); Sl 146 Sandro Salmodia; Sl 24 Sandro Salmodia; apoio: Sl 137 Sandro Salmodia |
| Natal | 96, 97, 98 (Natividade I, II, III); 148 (1º dom. depois do Natal); 147.12-20 ou 84 (2º dom.); 8 (Santo Nome, 1º jan.); 128 (Sagrada Família) | Sl 96 Avisita; Sl 98 Avisita; Sl 148 Manancial 148B; Sl 8 Manancial 8C; Sl 113 Manancial 113B; Sl 128 Manancial 128B. Faltam 97 e 147 — não invente |
| Epifania | 72 (6 jan.); 29 (Batismo); 40 (A), 139 (B), 36 (C); 27 (A), 19 (C); 15 (A); 131 (A), 103 (B); 2 ou 99 (Transfiguração); 84 ou 24 (Apresentação, 2 fev.) | Sl 139 “Asas da alva” (Érica Peixoto Vieira) ou “Sonda-me” (Daniel Lüdtke); Sl 36 Manancial 36B; Sl 27 “Casa do Senhor” (Mateus Gomes); Sl 19 Manancial 19B; Sl 15 Manancial 15B; Sl 40 Manancial 40B; Sl 131 Manancial 131B; Sl 103 Avisita ou Sandro Salmodia; Sl 99 “Vinde louvar” (Érica Peixoto Vieira); Sl 2 Manancial 2A. No Batismo, sem o Sl 29, use o Sl 2 como substituto (Mt 3.17 cita Sl 2.7) e anote a substituição |
| Quaresma | 51 (Cinzas); 32 (A), 25 (B), 91 (C); 121 (A), 22 (B), 27 (C); 95 (A), 19 (B), 63 (C); 23 (A), 107 (B), 32 (C); 130 (A), 51 ou 119.9-16 (B), 126 (C); penitenciais 6, 32, 38, 51, 102, 130, 143 | Sl 51 “Tua infinita graça” (Érica Peixoto Vieira); Sl 119.9-16 Manancial 119.9-16C; Sl 32 Manancial 32B ou Avisita; Sl 91 Manancial 91C ou “Esconderijo” (Mateus Gomes); Sl 121 Manancial 121B; Sl 63 Manancial 63B ou “Os meus lábios te louvam” (Mateus Gomes); Sl 27 “Casa do Senhor”; Sl 19 Manancial 19B; Sl 23 (várias versões — escolha uma e anote); Sl 126 Manancial 126B; Sl 42 “Espera em Deus” (Daniel Lüdtke); Sl 142 “Com a minha voz clamo ao Senhor” (Érica Peixoto Vieira) |
| Semana Santa | 36.5-11 (2ª feira); 71.1-14 (3ª); 70 (4ª); 116.1-2,12-19 (5ª Santa); 22 (6ª da Paixão); 31.1-4,15-16 ou 130 (Sábado Santo); Vigília: 136, 46, 16, 114 | Sl 36 Manancial 36B (2ª); Sl 31 “Salmo 31” (Carlos Sider); Sl 142 (Érica Peixoto Vieira); Sl 16 Avisita ou Projeto Os Puritanos; Sl 46 Sandro Salmodia; Sl 51 (Érica Peixoto Vieira) para culto de confissão. Faltam 22, 71, 70, 116, 130, 136 — não invente |
| Domingo de Ramos | 118.1-2,19-29 (palmas); 31.9-16 (Paixão); 24 (procissão) | Sl 24 Sandro Salmodia (entrada); Sl 31 (Carlos Sider) (Paixão); apoio: Sl 47 Manancial 47B. Falta o 118 — prioridade nas pendências, não invente |
| Tempo Pascal | 118.1-2,14-24 ou 114 (Páscoa); 16 (A), 133 (B), 150 (C); 116 (A), 4 (B), 30 (C); 23 (todos); 31 (A), 22 (B), 148 (C); 66 (A), 98 (B), 67 (C); 68 (A), 1 (B), 97 (C) | Sl 16 Avisita ou Projeto Os Puritanos; Sl 133 Manancial 133B; Sl 150 Avisita; Sl 4 Manancial 4B; Sl 23 (uma versão, anotada); Sl 31 (Carlos Sider); Sl 148 Manancial 148B; Sl 98 Avisita; Sl 1 Manancial 1B; Sl 33 Avisita; Sl 46 Sandro Salmodia; Sl 47 e Sl 93 Manancial. Falta o 118 — prioridade absoluta nas pendências |
| Ascensão | 47 ou 93 (RCL, três anos); tradição anglicana (1662): 8, 15, 21, 24, 47, 108 | Sl 47 Manancial 47B; Sl 93 Manancial 93B ou Avisita (“Reina o Senhor”); Sl 24 Sandro Salmodia; Sl 21 (Release); Sl 8 Manancial 8C; Sl 15 Manancial 15B; Sl 108 Avisita |
| Pentecostes | 104.24-34,35b (três anos); apoios: 51.10-12, 139.7-12, 143.10; Trindade: 8 (A e C), 29 (B) | Sl 104 “Salmo 104” (Grupo Mensagem); Sl 51 (Érica Peixoto Vieira); Sl 139 “Asas da alva” ou “Sonda-me”; Sl 133 Manancial 133B; Sl 117 Manancial 117B; Sl 87 Manancial 87B; Sl 8 Manancial 8C (Trindade) |
| Tempo Comum | Quase todo o Saltério, pelo tema e pela leitura do dia (ver guia) | Palavra e Lei: Sl 1 Manancial 1B, Sl 19 Manancial 19B, estrofes do Sl 119 Manancial (119.9-16C, 119.17-24C, 119.41-48B, 119.81-88B). Criação: Sl 8 Manancial 8C, Sl 104, Sl 33 Avisita. Refúgio: Sl 23, 27, 46, 91, 121, 131, 11, 16, 61. Confissão: Sl 32, Sl 51. Louvor: Sl 100, 103, 113, 117, 135, 146, 148, 149, 150. Reino: Sl 93, 94, 96, 98, 99, 10. Igreja e peregrinação: Sl 122, 128, 133, 134, 87. Lamento: Sl 42-43, 137, 142. Datas fixas: Reforma (31 out.) Sl 46 Sandro Salmodia; Todos os Santos Sl 34 (A), Sl 24 (B), Sl 149 (C); Ação de Graças Sl 100 Manancial 100B ou “Celebrai com júbilo ao Senhor” (Cleisson Barbosa) |
| Cristo Rei | 100 (A, alt. 95.1-7a), 93 (B), 46 ou Lc 1.68-79 (C); romano: 23 (A), 93 (B), 122 (C) | Sl 100 Manancial 100B, Avisita ou Cleisson Barbosa; Sl 93 Manancial 93B ou Avisita; Sl 46 Sandro Salmodia; Sl 122 Manancial 122B; apoios: Sl 2 Manancial 2A, Sl 24, Sl 47 Manancial 47B, Sl 96, Sl 98, Sl 99 (Érica Peixoto Vieira), Sl 21 (Release), Sl 149 Manancial 149B |

### 3. O que implementar — em ordem, em uma única passada

**A. Salmo cantado do dia na página Hoje — pelo tempo litúrgico da data**
- Na página “Hoje”, junto às leituras do dia e sem mexer nelas, acrescente um link discreto “Ouvir salmo do dia”, que abre o link direto do YouTube em nova aba. Mostre, junto ao link, o número do salmo, o título da versão e a origem (ex.: “Sl 85 — Sandro Salmodia”).
- O salmo é escolhido pela tabela de mapeamento: tempo litúrgico da data (Advento, Natal, Epifania, Quaresma, Semana Santa, Páscoa, Ascensão, Pentecostes, Trindade, Tempo Comum, Cristo Rei) + ano do lecionário (A/B/C). Hoje, 6 de dezembro de 2026, é o 2º Domingo do Advento, ano B, e o salmo do dia é o 85 — use-o como primeiro caso de teste.
- Se o salmo do dia não estiver na playlist (ex.: Sl 80 no 1º domingo do Advento, ano B), não mostre link cantado: mostre só o texto do salmo e sinalize nas pendências. Nunca substitua por outro salmo só para preencher.

**B. Salmo cantado por ofício — manhã, meio-dia e noite, na tradição dos Livros de Oração Comum (LOCs)**
- Em cada Ofício, acrescente um link discreto “Ouvir salmo deste ofício”, em nova aba, com número, título e origem — **além** dos cânticos fixos que já existem (“Logo de manhã”, cântico do Meio-Dia, “Oração da noite”) e **além** dos hinos do dia já implementados. Não remova, não mova e não troque nenhum deles.
- Seguir a tradição dos LOCs de ter salmos próprios por momento do dia, só com salmos que estão na playlist, em rotação determinística por data (a mesma data sempre mostra o mesmo salmo no mesmo ofício; dias diferentes mostram salmos diferentes):
  - **Manhã (Matutino / Laudes):** salmos de louvor, criação e confiança para começar o dia — piscina desta rotação: Sl 8, 19, 63, 90, 95 (se houver versão na playlist; se não houver, não use), 100, 104, 122, 146, 148, 150, 27, 33. Escolha a versão preferida por salmo e anote-a na tabela.
  - **Meio-dia:** salmos breves de confiança, orientação e recolhimento — piscina: Sl 1, 15, 23, 27, 119 (uma estrofe por dia, na ordem: 119.9-16, 119.17-24, 119.41-48, 119.81-88, girando), 121, 131, 133.
  - **Noite (Vésperas / Completas):** salmos de confiança, proteção e entrega — piscina: Sl 4, 23, 31, 42, 91, 121, 134, 139 (“Sonda-me” / “Asas da alva” só se o tom for de entrega e confiança; se não couber, não use à noite).
- Nunca mostre o mesmo salmo em dois ofícios diferentes no mesmo dia, e nunca o mesmo salmo em dois dias seguidos no mesmo ofício. Se uma piscina tiver poucos salmos, a rotação vai repetir mais — sinalize nas pendências em vez de inventar salmos.
- Nos ofícios de família / semanais / sazonais, use a mesma lógica: salmo do tempo litúrgico do dia + salmo do momento do dia, sem colisão com o salmo da página “Hoje” naquele dia.

**C. Salmo cantado no Lecionário Reformado — domingo e leituras diárias**
- Em cada domingo do Lecionário, ao lado das leituras, acrescente o link “Ouvir salmo do domingo”, com o salmo daquele domingo conforme o RCL e a tabela acima, quando ele estiver na playlist. Não altere as leituras, os intervalos, as datas nem a ordem.
- Nas leituras diárias do Lecionário (painel diário e página “Hoje”), acrescente o mesmo tipo de link junto ao salmo do dia, quando houver versão cantada na playlist.
- Se o salmo dominical / diário não estiver na playlist, mostre o texto do salmo sem link cantado e sinalize nas pendências.

**D. Salmo cantado nos Guias e nos Modelos — só como sugestão, sem mudar nada**
- No Guia Devocional de Leituras Bíblicas por Momento, quando o momento pedir um salmo (louvor, confissão, confiança), acrescente a sugestão do salmo cantado correspondente, com título, origem e link — sem alterar leituras, ordem dos momentos nem texto devocional.
- Nos Modelos de Liturgia, quando um momento pedir um salmo, acrescente “Salmo sugerido”, com título, origem e link — sem alterar a ordem dos momentos, o texto, as leituras nem as referências bíblicas.
- Se o momento não tiver salmo na playlist, deixe sem sugestão cantada e sinalize nas pendências.

**E. Coletas — remover a edição e restaurar a coleta nos Salmos do Lecionário (Fase 2E, incluída aqui para não gastar outra rodada)**
1. **Remova completamente a opção de editar as coletas dos Salmos** — botão, ícone, campo de texto, modal, formulário e qualquer outro elemento de edição, em TODOS os lugares onde ele aparece (Plano de 2 meses, Lecionário, página “Hoje”, página de Salmos e qualquer outro). Não esconda com CSS (`display: none` ou equivalente) e não desabilite o botão: **remova o código da edição**.
2. Remova também o código que sustenta a edição: a função que salva a coleta editada, o estado que guarda o texto editado e qualquer escrita em localStorage / armazenamento local feita pela edição. Se uma edição anterior sobrescreveu algum texto de coleta, **restaure o texto original** e garanta que nenhum valor editado continue sendo exibido.
3. Depois da remoção, a coleta é **somente leitura**: o texto aparece na tela, sem nenhum botão, ícone ou campo que permita alterá-lo. **Não altere o texto de nenhuma coleta** (fora a restauração do original, item E.2).
4. **Restaure a coleta em TODOS os Salmos do Lecionário**: no Salmo de cada domingo, nos Salmos das leituras diárias (painel diário e página “Hoje”) e em qualquer outro lugar onde um Salmo do Lecionário seja exibido. A coleta aparece junto ao Salmo, no mesmo lugar e com o mesmo formato que no Plano de 2 meses, que está funcionando.
5. Use a **mesma fonte de dados e o mesmo componente de exibição que o Plano de 2 meses usa**: o Salmo do Lecionário busca a coleta no mesmo arquivo de dados, pela mesma chave (número do Salmo), e mostra-a com o mesmo componente. Não copie o texto da coleta para um segundo lugar (não duplique o dado). **Não altere o comportamento do Plano de 2 meses.**
6. Padronize o rótulo: em todos os lugares (Plano de 2 meses e Lecionário), a coleta aparece com o rótulo **“Coleta”**. Se algum lugar hoje chama de “Oração baseada no Salmo X”, ajuste o rótulo — só o rótulo, o texto não muda.

### 4. Requisito obrigatório — os links TÊM que ser clicáveis

1. Use um elemento `<a>` real, com `href` com a URL completa do YouTube (`https://www.youtube.com/watch?v=...`), `target="_blank"` e `rel="noopener noreferrer"`. Nunca use `<div>`, `<span>` ou `<button>` com `onClick`, nunca `href="#"`, nunca URL em texto puro sem tag de link, nunca link curto `youtu.be` — converta para o formato completo.
2. O texto do link deve ser visível e legível, com o número do salmo, o título da versão e a origem. Não use link só com ícone, sem texto.
3. Nenhum CSS pode bloquear o clique: nenhum `pointer-events: none`, `z-index` negativo, camada transparente por cima, nem contêiner com `overflow: hidden` cortando a área clicável. Clicável em desktop e em celular, com o dedo, em tela estreita.
4. Verifique cada URL antes de entregar: URL válida do YouTube, sem espaço, sem caractere cortado. Se uma URL estiver malformada no arquivo de dados, corrija-a no arquivo de dados e liste a correção. **Não embuta vídeos no site.** Apenas links em nova aba, sem autoplay, sem dependência de player.
5. **Teste de clique obrigatório:** depois do build, abra o site e clique em cada tipo de link novo — um salmo na página Hoje, um salmo num Ofício da manhã, um no do meio-dia, um no da noite, um salmo num domingo do Lecionário e um salmo num Guia / Modelo — e confirme que o YouTube abre em nova aba, com o vídeo certo. Registre quais links foram clicados e o resultado. Se algum não abrir, não entregue a fase como pronta: diagnostique e corrija.

### 5. Regras de segurança para não gerar erro no GitHub e no Vercel

1. **NÃO REMOVA NENHUM LINK QUE JÁ EXISTE — SOMENTE ACRESCENTE.** Antes de editar, você fez o inventário (item 1.3). Nenhum link de hino, de cântico, de salmo, nem o link “Aprenda a cantar os salmos”, pode ser apagado, substituído, movido de lugar, nem ter título ou URL alterados. No relatório final, liste todos os links antigos e confirme, um por um, que continuam no site, no mesmo lugar, com a mesma URL.
2. **NÃO ALTERE O TEXTO DE NENHUMA COLETA** (fora a restauração do original, item 3E.2) **nem o texto de nenhuma leitura, salmo ou liturgia.**
3. **Alterações mínimas e cirúrgicas.** Não reescreva arquivos inteiros, não reestruture pastas, não troque de framework, não atualize dependências, não mude a configuração de build nem o `vercel.json` (se existir), salvo se for a causa comprovada de um problema — e, nesse caso, explique antes de mudar.
4. **Não altere o design, o layout, as cores, as fontes nem a navegação**, salvo para os botões/links novos (“Ouvir salmo do dia” / “Ouvir salmo deste ofício”), que devem seguir o estilo visual já existente (azul-marinho, off-white, terracota e dourado discreto).
5. **Não remova nem renomeie arquivos, rotas ou chaves de dados.** Os salmos cantados ficam num arquivo de dados próprio (por exemplo, `psalms.ts` / `psalms.json` ou equivalente na estrutura do projeto; se já existir um arquivo de salmos, reutilize-o — não crie um segundo). Não espalhe os links no código das páginas.
6. **Preserve o formato dos dados.** Não troque o formato dos textos bíblicos nem das referências. Não toque nas correções da Fase 1 / 1B nem nos hinos da Fase 2D.
7. **Um item por vez, com verificação.** Implemente A, verifique (incluindo o teste de clique); depois B, verifique; depois C, verifique; depois D, verifique; depois E, verifique. Não empilhe mudanças sem testar entre elas.
8. **Antes de qualquer commit, rode localmente:** o comando de lint (se existir) e o comando de build de produção (ex.: `npm run build`). O build precisa passar sem erros e sem warnings novos. Se falhar, não faça commit: diagnostique, corrija e rode de novo.
9. **Teste manual mínimo após o build:** abra a página Hoje em 6 de dezembro de 2026 (2º Domingo do Advento, ano B — Sl 85) e confirme o link certo; abra um Ofício da manhã, um do meio-dia e um da noite no mesmo dia e confirme que os três salmos são diferentes entre si e diferentes do salmo da página Hoje; abra um domingo do Lecionário e confirme o salmo cantado e a coleta com o rótulo “Coleta”; abra a página de Salmos e confirme que NÃO há mais nenhum botão ou campo de edição de coleta; confirme que o link “Aprenda a cantar os salmos” continua no mesmo lugar.
10. **Commit em passos pequenos, com mensagens claras em português**, por exemplo: `feat: adicionar dados dos salmos cantados por tempo e ofício`, `feat: salmo cantado do dia na página Hoje`, `feat: salmo cantado por ofício manhã meio-dia noite`, `feat: salmo cantado no lecionário`, `fix: remover edição das coletas dos salmos`, `fix: restaurar coleta nos salmos do lecionário`. Não faça um único commit gigante com tudo.
11. **Não faça push nem deploy sem a minha confirmação.** Prepare as alterações, mostre o resumo e aguarde eu autorizar o push para o GitHub. Depois do push, confira o deploy no Vercel e me avise se o status for de erro, com o log exato do erro.
12. **Plano de reversão:** se o deploy no Vercel falhar ou o site ficar quebrado após o push, diga imediatamente como reverter (qual commit reverter, qual comando usar) — não tente “consertar por cima” com novas mudanças apressadas.

### 6. O que você deve me devolver no final — em um único relatório curto

1. Diagnóstico (item 1): onde ficam Hoje, Ofícios, Lecionário, Salmos e coletas, e onde cada salmo entrou.
2. A tabela de mapeamento completa (dia / tempo / ofício / momento → salmo → versão → link), com a coluna “Link já existia no site? (sim/não)”.
3. Amostra da rotação corrigida: 6 a 12 de dezembro de 2026 (Advento), mostrando, por dia, o salmo da página Hoje, o do Lecionário, o do Ofício da manhã, o do meio-dia e o da noite — sem colisão no mesmo dia e sem repetição em dias seguidos no mesmo lugar.
4. Resumo das alterações, arquivo por arquivo.
5. Resultado do teste de clique, link por link (qual link, em qual página, se abriu o YouTube em nova aba com o vídeo certo).
6. Resultado do lint e do build de produção.
7. Lista de pendências: salmos sem versão cantada na playlist, dias/momentos sem salmo, faixas a confirmar (item 2), tempos com pouca variedade — com o motivo, sem inventar solução.
8. Causa raiz da edição das coletas e do sumiço da coleta no Lecionário, com arquivo e linha; lista do que foi removido para tirar a edição; lista dos lugares onde a coleta foi restaurada; confirmação de que o Plano de 2 meses continua igual e de que nenhum texto de coleta foi alterado.
9. **Lista de preservação:** todos os links que já existiam antes desta fase (hinos, cânticos fixos, “Aprenda a cantar os salmos”), cada um marcado como “preservado”, com local, título e URL.
10. Confirmação de que nada no design, na navegação, nas rotas, nas leituras ou nas dependências foi alterado — ou, se algo foi, exatamente o quê e por quê.

Comece pelo diagnóstico, pelo inventário (item 1.3) e pela tabela de mapeamento e só depois implemente. Não pule direto para a edição, e não considere a fase pronta enquanto algum link testado não abrir, algum link antigo não estiver preservado, a opção de editar as coletas existir em algum lugar, **ou** algum Salmo do Lecionário estiver sem a sua coleta.
