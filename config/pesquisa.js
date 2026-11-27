// ============================================================================
// config/pesquisa.js
//
// Configuração declarativa da pesquisa eleitoral. Nada relacionado a
// candidatos, perguntas ou textos deve ser escrito diretamente na lógica do
// aplicativo (js/*.js) — tudo vem deste arquivo. Trocar de município
// (Araguaína, Palmas, ...) ou atualizar candidatos significa editar este
// arquivo, nunca reescrever o motor.
//
// O app cobre mais de um município na mesma instância: cada rodada vira uma
// entrada em PESQUISAS_CONFIG (por id) e o pesquisador escolhe qual delas usar
// na tela inicial (js/inicio.js). A escolha fica salva no aparelho
// (localStorage) e define window.PESQUISA_CONFIG, que é o que todo o resto do
// app (coleta/dashboard/relatório) consome.
// ============================================================================

// ID sentinela usado em toda pergunta estimulada para representar
// "Não sabe / Não opinou". Mantido fora das listas de candidatos para que o
// motor sempre o adicione por último, sem randomizar. Igual em toda pesquisa.
const NSNO_ID = "nsno";
const NSNO_TEXTO = "Não sabe / Não opinou";

// --------------------------------------------------------------------
// Disputas estaduais/nacionais — Presidente, Governador e Senado não mudam
// de um município para outro dentro do Tocantins, então as listas de
// candidatos são compartilhadas entre todas as pesquisas municipais.
// --------------------------------------------------------------------
const CANDIDATOS_ESTADUAIS_TOCANTINS = {
  presidente: [
    { id: "lula", texto: "Lula" },
    { id: "flavio_bolsonaro", texto: "Flávio Bolsonaro" },
    { id: "ronaldo_caiado", texto: "Ronaldo Caiado" },
    { id: "romeu_zema", texto: "Romeu Zema" },
    { id: "renan_santos", texto: "Renan Santos" },
    { id: "augusto_cury", texto: "Augusto Cury" },
  ],
  presidente2Turno: [
    { id: "lula", texto: "Lula" },
    { id: "flavio_bolsonaro", texto: "Flávio Bolsonaro" },
  ],
  governador: [
    { id: "dorinha", texto: "Professora Dorinha" },
    { id: "vicentinho_junior", texto: "Vicentinho Júnior" },
    { id: "ataides_oliveira", texto: "Ataídes Oliveira" },
    { id: "laurez_moreira", texto: "Laurez Moreira" },
  ],
  governador2Turno: [
    { id: "dorinha", texto: "Professora Dorinha" },
    { id: "vicentinho_junior", texto: "Vicentinho Júnior" },
  ],
  senado: [
    { id: "eduardo_gomes", texto: "Eduardo Gomes" },
    { id: "carlos_gaguim", texto: "Carlos Gaguim" },
    { id: "alexandre_guimaraes", texto: "Alexandre Guimarães" },
    { id: "vanderlei_luxemburgo", texto: "Vanderlei Luxemburgo" },
    { id: "paulo_mourao", texto: "Paulo Mourão" },
    { id: "ronaldo_dimas", texto: "Ronaldo Dimas" },
    { id: "eli_borges", texto: "Eli Borges" },
    { id: "apostolo_flavio_braga", texto: "Apóstolo Flávio Braga" },
    { id: "fabio_ribeiro", texto: "Fábio Ribeiro" },
    { id: "helio_rodrigues", texto: "Hélio Rodrigues" },
    { id: "nilton_santos", texto: "Nilton Santos" },
    { id: "osvani_luz", texto: "Osvani Luz" },
    { id: "professor_osvaldo", texto: "Professor Osvaldo" },
  ],
};

// --------------------------------------------------------------------
// Questionário — array único e ordenado, igual em toda pesquisa municipal.
// O motor (js/questionario.js) apenas itera esta lista; tipos suportados:
// single_choice, open_text, two_votes. Uma função (não uma constante
// compartilhada) para que cada pesquisa tenha seu próprio array — nada aqui
// muda por município, mas evita qualquer risco de mutação cruzada.
// --------------------------------------------------------------------
function criarPerguntasPadrao() {
  return [
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Como você avalia o governo do Tocantins na gestão Wanderlei Barbosa?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otimo", texto: "Ótimo", valorNum: 5 },
        { id: "bom", texto: "Bom", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessimo", texto: "Péssimo", valorNum: 1 },
      ],
    },
    {
      id: "q2",
      tipo: "single_choice",
      texto: "Se a eleição para Presidente fosse hoje, em qual destes candidatos você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q3",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno para Presidente, se a disputa fosse entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      id: "q4",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Governador(a) do Estado do Tocantins?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q5",
      tipo: "single_choice",
      texto:
        "Em qual destes candidatos a Governador(a) do Estado do Tocantins você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q6",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno para Governador do Estado do Tocantins, se a disputa fosse entre Professora Dorinha e Vicentinho Júnior, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "governador2Turno",
    },
    {
      id: "q7",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senado Federal, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      // O mesmo candidato REAL não pode ser 1º e 2º voto; NS/NO pode ser
      // escolhido em cada voto de forma independente.
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q8",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado Federal do Estado do Tocantins?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q9",
      tipo: "single_choice",
      texto: "Em qual destes candidatos a Deputado Federal do Estado do Tocantins você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q10",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado Estadual do Tocantins?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q11",
      tipo: "single_choice",
      texto: "Em qual destes candidatos a Deputado Estadual do Estado do Tocantins você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q12",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Como você avalia a administração do(a) atual prefeito(a) {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otima", texto: "Ótima", valorNum: 5 },
        { id: "boa", texto: "Boa", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessima", texto: "Péssima", valorNum: 1 },
      ],
    },
  ];
}

// --------------------------------------------------------------------
// Mapa semântico do questionário padrão (Tocantins) — usado pelo
// dashboard/relatório para saber qual id de pergunta representa cada
// disputa, em vez de assumir "q2 é sempre Presidente" etc. Necessário
// porque o questionário do Maranhão (ver PERGUNTAS_SEMANTICAS_MARANHAO)
// usa uma ordem diferente de perguntas para as mesmas disputas.
// --------------------------------------------------------------------
const PERGUNTAS_SEMANTICAS_PADRAO = {
  avaliacaoEstadual: "q1",
  presidente1Turno: "q2",
  presidente2Turno: "q3",
  governadorAberta: "q4",
  governadorEstimulada: "q5",
  governador2Turno: "q6",
  senado: "q7",
  depFederalAberta: "q8",
  depFederalEstimulada: "q9",
  depEstadualAberta: "q10",
  depEstadualEstimulada: "q11",
  avaliacaoPrefeito: "q12",
};

// --------------------------------------------------------------------
// Pesquisa: Araguaína 2026
// --------------------------------------------------------------------
const PESQUISA_ARAGUAINA = {
  id: "araguaina",
  pesquisa: {
    nome: "Pesquisa Eleitoral Araguaína 2026",
    municipio: "Araguaína",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Wagner Rodrigues",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "irata_abreu", texto: "Iratã Abreu" },
      { id: "celio_moura", texto: "Célio Moura" },
      { id: "jorge_carneiro", texto: "Jorge Carneiro" },
      { id: "divina_betania", texto: "Divina Betânia" },
      { id: "delegada_sara", texto: "Delegada Sara" },
      { id: "samira_bezerra", texto: "Samira Bezerra" },
    ],
    deputadoEstadual: [
      { id: "jorge_frederico", texto: "Jorge Frederico" },
      { id: "valderez", texto: "Valderez" },
      { id: "marcus_marcelo", texto: "Marcus Marcelo" },
      { id: "eduardo_madruga", texto: "Eduardo Madruga" },
      { id: "elenil_da_penha", texto: "Elenil da Penha" },
      { id: "gipao", texto: "Gipão" },
      { id: "issan_saado", texto: "Issan Saado" },
      { id: "dra_angela", texto: "Dra. Ângela" },
      { id: "cezar_halum", texto: "Cézar Halum" },
      { id: "olynto_neto", texto: "Olynto Neto" },
      { id: "raul_cayres", texto: "Raul Cayres" },
      { id: "wilson_carvalho", texto: "Wilson Carvalho" },
      { id: "marcos_duarte", texto: "Marcos Duarte" },
      { id: "joao_rigo", texto: "João Rigo" },
      { id: "teciliano_gomes", texto: "Teciliano Gomes" },
      { id: "junior_diamantino", texto: "Júnior Diamantino" },
      { id: "kasarin", texto: "Kasarin" },
    ],
  },
  perguntas: criarPerguntasPadrao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PADRAO,
};

// --------------------------------------------------------------------
// Pesquisa: Palmas 2026
// --------------------------------------------------------------------
const PESQUISA_PALMAS = {
  id: "palmas",
  pesquisa: {
    nome: "Pesquisa Eleitoral Palmas 2026",
    municipio: "Palmas",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Eduardo Siqueira",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "ricardo_ayres", texto: "Ricardo Ayres" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "felipe_martins", texto: "Felipe Martins" },
      { id: "irata_abreu", texto: "Iratã Abreu" },
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "mauricio_buffon", texto: "Maurício Buffon" },
      { id: "celio_moura", texto: "Célio Moura" },
    ],
    deputadoEstadual: [
      { id: "carlos_amastha", texto: "Carlos Amastha" },
      { id: "moisemar_marinho", texto: "Moisemar Marinho" },
      { id: "eduardo_fortes", texto: "Eduardo Fortes" },
      { id: "professor_junior_geo", texto: "Professor Júnior Geo" },
      { id: "leo_barbosa", texto: "Léo Barbosa" },
      { id: "vanda_monteiro", texto: "Vanda Monteiro" },
      { id: "claudia_lelis", texto: "Cláudia Lelis" },
      { id: "eduardo_mantoan", texto: "Eduardo Mantoan" },
      { id: "valdemar_junior", texto: "Valdemar Júnior" },
      { id: "rubens_uchoa", texto: "Rubens Uchôa" },
      { id: "dulce_miranda", texto: "Dulce Miranda" },
      { id: "cleiton_cardoso", texto: "Cleiton Cardoso" },
      { id: "ivory_de_lira", texto: "Ivory de Lira" },
      { id: "toinho_andrade", texto: "Toinho Andrade" },
      { id: "marcos_junior", texto: "Marcos Júnior" },
      { id: "dr_vinicius_pires", texto: "Dr. Vinicius Pires" },
      { id: "marycats", texto: "MaryCats" },
      { id: "thiago_borges", texto: "Thiago Borges" },
      { id: "dian_carlos", texto: "Dian Carlos" },
      { id: "walter_viana", texto: "Walter Viana" },
      { id: "pastor_nelcivan", texto: "Pastor Nelcivan" },
    ],
  },
  perguntas: criarPerguntasPadrao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PADRAO,
};

// --------------------------------------------------------------------
// Pesquisa: Gurupi 2026
// --------------------------------------------------------------------
const PESQUISA_GURUPI = {
  id: "gurupi",
  pesquisa: {
    nome: "Pesquisa Eleitoral Gurupi 2026",
    municipio: "Gurupi",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Josi Nunes",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "luana_nunes", texto: "Luana Nunes" },
      { id: "fabio_vaz", texto: "Fabio Vaz" },
      { id: "felipe_martins", texto: "Felipe Martins" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "irata", texto: "Iratã" },
      { id: "ricardo_ayres", texto: "Ricardo Ayres" },
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "jair_farias", texto: "Jair Farias" },
    ],
    deputadoEstadual: [
      { id: "eduardo_fortes", texto: "Eduardo Fortes" },
      { id: "gutierres", texto: "Gutierres" },
      { id: "eduardo_do_dertins", texto: "Eduardo do Dertins" },
      { id: "gleydson_nato", texto: "Gleydson Nato" },
      { id: "ivanilson", texto: "Ivanilson" },
      { id: "toinho_andrade", texto: "Toinho Andrade" },
      { id: "leo_barbosa", texto: "Léo Barbosa" },
      { id: "prof_junior_geo", texto: "Prof. Júnior Geo" },
      { id: "carlos_amastha", texto: "Carlos Amastha" },
      { id: "vanda_monteiro", texto: "Vanda Monteiro" },
      { id: "ivory_de_lira", texto: "Ivory de Lira" },
      { id: "claudia_lelis", texto: "Cláudia Lelis" },
      { id: "dulce_miranda", texto: "Dulce Miranda" },
      { id: "valdemar_junior", texto: "Valdemar Júnior" },
    ],
  },
  perguntas: criarPerguntasPadrao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PADRAO,
};

// --------------------------------------------------------------------
// Pesquisa: Porto Nacional 2026
// --------------------------------------------------------------------
const PESQUISA_PORTO_NACIONAL = {
  id: "porto_nacional",
  pesquisa: {
    nome: "Pesquisa Eleitoral Porto Nacional 2026",
    municipio: "Porto Nacional",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Ronivon Maciel",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "ricardo_ayres", texto: "Ricardo Ayres" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "felipe_martins", texto: "Felipe Martins" },
      { id: "irata_abreu", texto: "Iratã Abreu" },
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "mauricio_buffon", texto: "Maurício Buffon" },
      { id: "celio_moura", texto: "Célio Moura" },
    ],
    deputadoEstadual: [
      { id: "valdemar_junior", texto: "Valdemar Júnior" },
      { id: "toinho_andrade", texto: "Toinho Andrade" },
      { id: "silvaney_rabelo", texto: "Silvaney Rabelo" },
      { id: "otoniel", texto: "Otoniel" },
      { id: "carlos_amastha", texto: "Carlos Amastha" },
      { id: "moisemar_marinho", texto: "Moisemar Marinho" },
      { id: "eduardo_fortes", texto: "Eduardo Fortes" },
      { id: "professor_junior_geo", texto: "Professor Júnior Geo" },
      { id: "leo_barbosa", texto: "Léo Barbosa" },
      { id: "vanda_monteiro", texto: "Vanda Monteiro" },
      { id: "claudia_lelis", texto: "Cláudia Lelis" },
      { id: "eduardo_mantoan", texto: "Eduardo Mantoan" },
      { id: "rubens_uchoa", texto: "Rubens Uchôa" },
      { id: "dulce_miranda", texto: "Dulce Miranda" },
      { id: "cleiton_cardoso", texto: "Cleiton Cardoso" },
      { id: "ivory_de_lira", texto: "Ivory de Lira" },
    ],
  },
  perguntas: criarPerguntasPadrao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PADRAO,
};

// --------------------------------------------------------------------
// Pesquisa: Paraíso do Tocantins 2026
// --------------------------------------------------------------------
const PESQUISA_PARAISO = {
  id: "paraiso",
  pesquisa: {
    nome: "Pesquisa Eleitoral Paraíso do Tocantins 2026",
    municipio: "Paraíso do Tocantins",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Celso Morais",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "fabio_vaz", texto: "Fábio Vaz" },
      { id: "osires_damaso", texto: "Osires Damaso" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "ricardo_ayres", texto: "Ricardo Ayres" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "felipe_martins", texto: "Felipe Martins" },
      { id: "irata_abreu", texto: "Iratã Abreu" },
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "mauricio_buffon", texto: "Maurício Buffon" },
      { id: "celio_moura", texto: "Célio Moura" },
    ],
    deputadoEstadual: [
      { id: "prof_deley", texto: "Prof. Deley" },
      { id: "nilton_franco", texto: "Nilton Franco" },
      { id: "carlos_amastha", texto: "Carlos Amastha" },
      { id: "valdemar_junior", texto: "Valdemar Júnior" },
      { id: "leo_barbosa", texto: "Léo Barbosa" },
      { id: "prof_junior_geo", texto: "Prof. Júnior Geo" },
      { id: "toinho_andrade", texto: "Toinho Andrade" },
      { id: "silvaney_rabelo", texto: "Silvaney Rabelo" },
      { id: "moisemar_marinho", texto: "Moisemar Marinho" },
      { id: "eduardo_fortes", texto: "Eduardo Fortes" },
      { id: "vanda_monteiro", texto: "Vanda Monteiro" },
      { id: "claudia_lelis", texto: "Cláudia Lelis" },
      { id: "eduardo_mantoan", texto: "Eduardo Mantoan" },
      { id: "rubens_uchoa", texto: "Rubens Uchôa" },
      { id: "dulce_miranda", texto: "Dulce Miranda" },
      { id: "cleiton_cardoso", texto: "Cleiton Cardoso" },
      { id: "ivory_de_lira", texto: "Ivory de Lira" },
    ],
  },
  perguntas: criarPerguntasPadrao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PADRAO,
};

// --------------------------------------------------------------------
// Questionário — Piraquê (TO). Instrumento próprio enviado pelo cliente:
// diferente do padrão do Tocantins (criarPerguntasPadrao()), não tem
// avaliação do governo estadual (q1 do padrão) nem pergunta aberta para
// Governador antes da estimulada; tem 2º turno para Governador (que o
// padrão TO também tem) e usa aprovação BINÁRIA de prefeito (estilo
// Maranhão/Itinga do Maranhão), não a escala de 5 pontos do padrão TO.
// Termina com espontânea sobre o(a) próximo(a) prefeito(a) em 2028, igual
// ao padrão usado em vários municípios do MA (Magalhães de Almeida, Santa
// Quitéria do Maranhão, Chapadinha, Mata Roma).
// --------------------------------------------------------------------
function criarPerguntasPiraqueTO() {
  return [
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você vai votar para Presidente da República?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q2",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno, entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      id: "q3",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você vai votar para Governador(a) do Estado do Tocantins?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q4",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno, entre Professora Dorinha e Vicentinho Júnior, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "governador2Turno",
    },
    {
      id: "q5",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senador do Estado do Tocantins, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q6",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado Federal do Estado do Tocantins?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q7",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Federal do Estado do Tocantins?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q8",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Estadual do Estado do Tocantins?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q9",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Estadual do Estado do Tocantins?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q10",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova a administração do atual prefeito {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
    {
      id: "q11",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Piraquê-TO?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ];
}

const PERGUNTAS_SEMANTICAS_PIRAQUE_TO = {
  presidente1Turno: "q1",
  presidente2Turno: "q2",
  governadorEstimulada: "q3",
  governador2Turno: "q4",
  senado: "q5",
  depFederalAberta: "q6",
  depFederalEstimulada: "q7",
  depEstadualAberta: "q8",
  depEstadualEstimulada: "q9",
  avaliacaoPrefeito: "q10",
};

// --------------------------------------------------------------------
// Pesquisa: Piraquê (TO) 2026
// --------------------------------------------------------------------
const PESQUISA_PIRAQUE_TO = {
  id: "piraque_to",
  pesquisa: {
    nome: "Pesquisa Eleitoral Piraquê (TO) 2026",
    municipio: "Piraquê",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Neto S.O.S",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "henrique_martins", texto: "Henrique Martins" },
      { id: "felipe_martins", texto: "Felipe Martins" },
    ],
    deputadoEstadual: [
      { id: "gipao", texto: "Gipão" },
      { id: "marcus_marcelo", texto: "Marcus Marcelo" },
      { id: "alessandro_borges", texto: "Alessandro Borges" },
      { id: "eduardo_madruga", texto: "Eduardo Madruga" },
      { id: "wiston_gomes", texto: "Wiston Gomes" },
    ],
  },
  perguntas: criarPerguntasPiraqueTO(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PIRAQUE_TO,
};

// --------------------------------------------------------------------
// Pesquisa: Araguatins (TO) 2026
//
// Instrumento próprio enviado pelo cliente: mesma estrutura/ordem de
// perguntas de Piraquê (TO) — ver criarPerguntasPiraqueTO() acima — então
// reaproveita a função em vez de duplicar o array, só sobrescrevendo a q11
// (espontânea final), cujo texto cita o município por extenso ("Araguatins-TO")
// em vez de usar {{prefeito}}. Reaproveita também o mapa semântico
// PERGUNTAS_SEMANTICAS_PIRAQUE_TO, já que os papéis (q1..q11) são idênticos.
// --------------------------------------------------------------------
function criarPerguntasAraguatinsTO() {
  const perguntas = criarPerguntasPiraqueTO();
  const q11 = perguntas.find((p) => p.id === "q11");
  q11.texto =
    "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Araguatins-TO?";
  return perguntas;
}
const PESQUISA_ARAGUATINS_TO = {
  id: "araguatins_to",
  pesquisa: {
    nome: "Pesquisa Eleitoral Araguatins (TO) 2026",
    municipio: "Araguatins",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Aquiles da Areia",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "irata_abreu", texto: "Iratã Abreu" },
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "osires_damaso", texto: "Osires Damaso" },
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "felipe_martins", texto: "Felipe Martins" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
      { id: "celio_moura", texto: "Célio Moura" },
      { id: "fabio_vaz", texto: "Fábio Vaz" },
    ],
    deputadoEstadual: [
      { id: "wesla_do_aquiles", texto: "Wesla do Aquiles" },
      { id: "wiston_gomes", texto: "Wiston Gomes" },
      { id: "wanderley_milhomem", texto: "Wanderley Milhomem" },
      { id: "paulinho_do_bonifacio", texto: "Paulinho do Bonifácio" },
      { id: "prof_adriano", texto: "Prof. Adriano" },
      { id: "ho_che_min", texto: "Ho Che Min" },
      { id: "katia_chaves", texto: "Kátia Chaves" },
      { id: "eduardo_dertins", texto: "Eduardo Dertins" },
      { id: "moisemar_marinho", texto: "Moisemar Marinho" },
      { id: "jorge_frederico", texto: "Jorge Frederico" },
      { id: "marcus_marcelo", texto: "Marcus Marcelo" },
    ],
  },
  perguntas: criarPerguntasAraguatinsTO(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PIRAQUE_TO,
};

// --------------------------------------------------------------------
// Pesquisa: Xambioá (TO) 2026
//
// Instrumento próprio enviado pelo cliente: mesma estrutura/ordem de
// perguntas de Piraquê/Araguatins (q1..q10) — ver criarPerguntasPiraqueTO()
// acima — porém SEM a q11 (espontânea sobre o próximo prefeito em 2028): o
// questionário de Xambioá termina na aprovação binária do prefeito (q10).
// Reaproveita a função e descarta a q11, e reaproveita também o mapa
// semântico PERGUNTAS_SEMANTICAS_PIRAQUE_TO (que já não mapeia a q11).
// --------------------------------------------------------------------
function criarPerguntasXambioaTO() {
  return criarPerguntasPiraqueTO().filter((p) => p.id !== "q11");
}
const PESQUISA_XAMBIOA_TO = {
  id: "xambioa_to",
  pesquisa: {
    nome: "Pesquisa Eleitoral Xambioá (TO) 2026",
    municipio: "Xambioá",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Dr. Mayck Câmara",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_TOCANTINS,
    deputadoFederal: [
      { id: "alfredo_junior", texto: "Alfredo Júnior" },
      { id: "tiago_dimas", texto: "Tiago Dimas" },
      { id: "janad_valcari", texto: "Janad Valcari" },
      { id: "jair_farias", texto: "Jair Farias" },
      { id: "lucas_campelo", texto: "Lucas Campelo" },
      { id: "sandoval_cardoso", texto: "Sandoval Cardoso" },
    ],
    deputadoEstadual: [
      { id: "junior_diamantino", texto: "Júnior Diamantino" },
      { id: "raul_cayres", texto: "Raul Cayres" },
      { id: "gipao", texto: "Gipão" },
      { id: "jorge_frederico", texto: "Jorge Frederico" },
      { id: "marcus_marcelo", texto: "Marcus Marcelo" },
      { id: "paulinho_do_bonifacio", texto: "Paulinho do Bonifácio" },
      { id: "eduardo_dertins", texto: "Eduardo Dertins" },
      { id: "terciliano_gomes", texto: "Terciliano Gomes" },
      { id: "van_van_milhomem", texto: "Van Van Milhomem" },
      { id: "vanda_monteiro", texto: "Vanda Monteiro" },
      { id: "katia_chaves", texto: "Kátia Chaves" },
      { id: "marcos_junior", texto: "Marcos Júnior" },
    ],
  },
  perguntas: criarPerguntasXambioaTO(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_PIRAQUE_TO,
};

// --------------------------------------------------------------------
// Questionário — 2º turno, Tocantins (Carrasco Bonito, Darcinópolis,
// Aguiarnópolis). Instrumentos pós-1º turno (eleição em 25/10/2026): só as
// duas disputas que seguem em 2º turno no TO (Presidente e Governador,
// estimuladas com os dois finalistas), aprovação binária do prefeito e um
// bloco municipal de 2028 — espontânea e estimulada para prefeito,
// espontânea para vereador e "vereador mais atuante" entre os atuais da
// Câmara.
//
// Os instrumentos variam no tamanho: Darcinópolis não tem a espontânea de
// prefeito (6 perguntas; a estimulada abre o bloco de 2028 e por isso traz
// o "Em relação às eleições municipais de 2028" no próprio texto). Os ids
// são sempre sequenciais e batem com a numeração do instrumento do cliente
// (q1..q6 ou q1..q7). Logo, o mesmo id NÃO significa a mesma pergunta entre
// municípios (q4 é a espontânea em Carrasco Bonito e a estimulada em
// Darcinópolis): quem cruza municípios resolve pelo papel em
// `perguntasSemanticas`, nunca pelo id. O banco (EAV) não depende do número
// de perguntas — cada resposta é uma linha (entrevista_id, questao).
//
// Os papéis municipais (prefeito2028*, vereador*) existem para o relatório
// Excel; dashboard.js/relatorio.js/desempenho.js só consultam os papéis que
// conhecem e ignoram estes.
// --------------------------------------------------------------------
function criarPerguntasSegundoTurnoMunicipalTO(cidadeUF, { espontaneaPrefeito = true } = {}) {
  const perguntas = [
    {
      papel: "presidente2Turno",
      tipo: "single_choice",
      texto:
        "Nesta eleição de 2º turno para Presidente, entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      papel: "governador2Turno",
      tipo: "single_choice",
      texto:
        "Nesta eleição de 2º turno para Governo do Estado, entre Professora Dorinha e Vicentinho Júnior, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "governador2Turno",
    },
    {
      papel: "avaliacaoPrefeito",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova a administração do atual prefeito {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
    espontaneaPrefeito && {
      papel: "prefeito2028Aberta",
      tipo: "open_text",
      texto: `Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para prefeito(a) de ${cidadeUF}?`,
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      papel: "prefeito2028Estimulada",
      tipo: "single_choice",
      texto: espontaneaPrefeito
        ? `Dentre estes nomes, em quem você simpatizaria em votar para prefeito(a) de ${cidadeUF} em 2028?`
        : `Em relação às eleições municipais de 2028, em qual destes nomes você simpatizaria em votar para prefeito(a) de ${cidadeUF}?`,
      obrigatoria: true,
      randomize: true,
      opcoesRef: "prefeito2028",
    },
    {
      papel: "vereador2028Aberta",
      tipo: "open_text",
      texto: "Quem você queria como vereador(a) eleito(a) ou reeleito(a) nas eleições municipais de 2028?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      papel: "vereadorMaisAtuante",
      tipo: "single_choice",
      texto: `Na sua visão política, qual dos atuais vereadores de ${cidadeUF} é o mais atuante na Câmara Municipal?`,
      obrigatoria: true,
      randomize: true,
      opcoesRef: "vereadoresAtuais",
    },
  ].filter(Boolean);
  return perguntas.map(({ papel, ...pergunta }, i) => ({ id: `q${i + 1}`, papel, ...pergunta }));
}

/** Mapa papel → id derivado das próprias perguntas, para não manter à mão
 *  um mapa por variante de tamanho do instrumento. */
function mapaSemantico(perguntas) {
  return Object.fromEntries(perguntas.filter((p) => p.papel).map((p) => [p.papel, p.id]));
}

function criarPesquisaSegundoTurnoMunicipalTO({ id, municipio, prefeitoAtual, prefeito2028, vereadoresAtuais, espontaneaPrefeito, ativoParaColeta = true }) {
  const perguntas = criarPerguntasSegundoTurnoMunicipalTO(`${municipio}-TO`, { espontaneaPrefeito });
  return {
    id,
    pesquisa: {
      nome: `Pesquisa Eleitoral ${municipio} (TO) 2026 — 2º turno`,
      municipio,
    },
    ativoParaColeta,
    prefeitoAtual,
    NSNO_ID,
    NSNO_TEXTO,
    candidatos: {
      presidente2Turno: CANDIDATOS_ESTADUAIS_TOCANTINS.presidente2Turno,
      governador2Turno: CANDIDATOS_ESTADUAIS_TOCANTINS.governador2Turno,
      prefeito2028,
      vereadoresAtuais,
    },
    perguntas,
    perguntasSemanticas: mapaSemantico(perguntas),
  };
}

// --------------------------------------------------------------------
// Pesquisa: Carrasco Bonito (TO) 2026 — 2º turno (7 perguntas)
// --------------------------------------------------------------------
const PESQUISA_CARRASCO_BONITO_TO = criarPesquisaSegundoTurnoMunicipalTO({
  id: "carrasco_bonito_to",
  municipio: "Carrasco Bonito",
  prefeitoAtual: "Nego do Foguim",
  ativoParaColeta: false,
  prefeito2028: [
    { id: "adriano_do_edmundo", texto: "Adriano do Edmundo" },
    { id: "carlos_alberto", texto: "Carlos Alberto" },
  ],
  vereadoresAtuais: [
    { id: "johnnatan", texto: "Johnnatan" },
    { id: "chico_dodo", texto: "Chico Dodó" },
    { id: "nena", texto: "Nena" },
    { id: "danilo_martins", texto: "Danilo Martins" },
    { id: "rafael_da_nubia", texto: "Rafael da Núbia" },
    { id: "ronildo_ferraz", texto: "Ronildo Ferraz" },
    { id: "negao", texto: "Negão" },
    { id: "carlinhos_pit_dog", texto: "Carlinhos Pit Dog" },
    { id: "jocelma_da_jovita", texto: "Jocelma da Jovita" },
  ],
});

// --------------------------------------------------------------------
// Pesquisa: Darcinópolis (TO) 2026 — 2º turno (6 perguntas: sem a
// espontânea de prefeito 2028)
// --------------------------------------------------------------------
const PESQUISA_DARCINOPOLIS_TO = criarPesquisaSegundoTurnoMunicipalTO({
  id: "darcinopolis_to",
  municipio: "Darcinópolis",
  prefeitoAtual: "Raimundo Curica",
  espontaneaPrefeito: false,
  ativoParaColeta: false,
  prefeito2028: [
    { id: "raimundo_curica", texto: "Raimundo Curica" },
    { id: "professora_marcela", texto: "Professora Marcela" },
    { id: "denize_valeria", texto: "Denize Valéria" },
    { id: "roberto_da_farmacia", texto: "Roberto da Farmácia" },
  ],
  vereadoresAtuais: [
    { id: "junior_pescoco", texto: "Júnior Pescoço" },
    { id: "professora_marcela", texto: "Professora Marcela" },
    { id: "edyneilla", texto: "Edyneilla" },
    { id: "gilson", texto: "Gilson" },
    { id: "james_vaqueiro", texto: "James Vaqueiro" },
    { id: "edimilson", texto: "Edimilson" },
    { id: "daniel_do_povo", texto: "Daniel do Povo" },
    { id: "jeovane_pesado", texto: "Jeovane Pesado" },
    { id: "zezinho", texto: "Zezinho" },
  ],
});

// --------------------------------------------------------------------
// Pesquisa: Aguiarnópolis (TO) 2026 — 2º turno (7 perguntas)
// --------------------------------------------------------------------
const PESQUISA_AGUIARNOPOLIS_TO = criarPesquisaSegundoTurnoMunicipalTO({
  id: "aguiarnopolis_to",
  municipio: "Aguiarnópolis",
  prefeitoAtual: "Wanderly",
  ativoParaColeta: false,
  prefeito2028: [
    { id: "ivan_paz", texto: "Ivan Paz" },
    { id: "keninha", texto: "Keninha" },
    { id: "elias_junior", texto: "Elias Júnior" },
    { id: "gildete_cabral", texto: "Gildete Cabral" },
    { id: "jean_oliveira", texto: "Jean Oliveira" },
    { id: "marcio_araujo", texto: "Márcio Araújo" },
    { id: "paulo_labre", texto: "Paulo Labre" },
    { id: "amanda_cunha", texto: "Amanda Cunha" },
  ],
  vereadoresAtuais: [
    { id: "vaqueiro", texto: "Vaqueiro" },
    { id: "ruberval", texto: "Ruberval" },
    { id: "wdson", texto: "Wdson" },
    { id: "jean_oliveira", texto: "Jean Oliveira" },
    { id: "isaque_do_laboratorio", texto: "Isaque do Laboratório" },
    { id: "elias_junior", texto: "Elias Júnior" },
    { id: "nonatinho_do_coco", texto: "Nonatinho do Coco" },
    { id: "gean_carlos", texto: "Gean Carlos" },
    { id: "rafael", texto: "Rafael" },
  ],
});

// --------------------------------------------------------------------
// Disputas estaduais/nacionais — Maranhão. Compartilhadas entre todas as
// pesquisas municipais do MA, igual ao padrão do Tocantins acima.
// --------------------------------------------------------------------
const CANDIDATOS_ESTADUAIS_MARANHAO = {
  presidente: [
    { id: "lula", texto: "Lula" },
    { id: "flavio_bolsonaro", texto: "Flávio Bolsonaro" },
    { id: "ronaldo_caiado", texto: "Ronaldo Caiado" },
    { id: "romeu_zema", texto: "Romeu Zema" },
    { id: "augusto_cury", texto: "Augusto Cury" },
    { id: "renan_santos", texto: "Renan Santos" },
  ],
  presidente2Turno: [
    { id: "lula", texto: "Lula" },
    { id: "flavio_bolsonaro", texto: "Flávio Bolsonaro" },
  ],
  governador: [
    { id: "orleans_brandao", texto: "Orleans Brandão" },
    { id: "eduardo_braide", texto: "Eduardo Braide" },
    { id: "roberto_rocha", texto: "Roberto Rocha" },
    { id: "felipe_camarao", texto: "Felipe Camarão" },
  ],
  // Lista recebida em 2026-09-13; usuário sinalizou que ainda pode ajustar
  // esta relação (ver conversa) — conferir antes de abrir a coleta em campo.
  senado: [
    { id: "lahesio_bonfim", texto: "Lahésio Bonfim" },
    { id: "roseana_sarney", texto: "Roseana Sarney" },
    { id: "weverton_rocha", texto: "Weverton Rocha" },
    { id: "andre_fufuca", texto: "André Fufuca" },
    { id: "eliziane_gama", texto: "Eliziane Gama" },
    { id: "dr_hilton_goncalo", texto: "Dr. Hilton Gonçalo" },
    { id: "cidonio_goncalves", texto: "Cidônio Gonçalves" },
  ],
};

// --------------------------------------------------------------------
// Questionário padrão Maranhão — mesma lógica de criarPerguntasPadrao()
// acima, mas segue a ordem/formato do questionário aplicado no MA: inclui
// avaliação separada do governo Lula (q1) e do governo estadual (q2), e a
// pergunta sobre o(a) prefeito(a) é binária (aprova/desaprova), não em
// escala de 5 pontos.
// --------------------------------------------------------------------
function criarPerguntasPadraoMaranhao() {
  return [
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Como você avalia o governo do Presidente Lula?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otimo", texto: "Ótimo", valorNum: 5 },
        { id: "bom", texto: "Bom", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessimo", texto: "Péssimo", valorNum: 1 },
      ],
    },
    {
      id: "q2",
      tipo: "single_choice",
      texto: "Como você avalia o governo do Maranhão na gestão Carlos Brandão?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otimo", texto: "Ótimo", valorNum: 5 },
        { id: "bom", texto: "Bom", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessimo", texto: "Péssimo", valorNum: 1 },
      ],
    },
    {
      id: "q3",
      tipo: "single_choice",
      texto: "Em qual destes candidatos a Presidente da República você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q4",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno, entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      id: "q5",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Governador do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q6",
      tipo: "single_choice",
      texto: "Em qual destes candidatos a Governador você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q7",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senado Federal, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q8",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado Federal do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q9",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado Federal do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q10",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q11",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q12",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova a atual administração do(a) prefeito(a) {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
  ];
}

// --------------------------------------------------------------------
// Mapa semântico do questionário padrão do Maranhão — mesma finalidade de
// PERGUNTAS_SEMANTICAS_PADRAO, mas seguindo a ordem própria do MA: inclui
// "avaliacaoPresidente" (exclusiva do MA) e não tem "governador2Turno"
// (o MA não pergunta 2º turno para Governador).
// --------------------------------------------------------------------
const PERGUNTAS_SEMANTICAS_MARANHAO = {
  avaliacaoPresidente: "q1",
  avaliacaoEstadual: "q2",
  presidente1Turno: "q3",
  presidente2Turno: "q4",
  governadorAberta: "q5",
  governadorEstimulada: "q6",
  senado: "q7",
  depFederalAberta: "q8",
  depFederalEstimulada: "q9",
  depEstadualAberta: "q10",
  depEstadualEstimulada: "q11",
  avaliacaoPrefeito: "q12",
};

// --------------------------------------------------------------------
// Questionário — Itinga do Maranhão (MA) e seus povoados (Paulistão,
// Cajuapará). Instrumento próprio enviado pelo cliente para este
// município: diferente do padrão MA acima, NÃO pergunta avaliação do
// governo Lula/estadual, mas pergunta 2º turno para Governador (que o
// padrão MA não tem); prefeito(a) segue binário (aprova/desaprova), igual
// ao padrão MA. Compartilhado pelos 3 (sede + 2 povoados) porque é o mesmo
// instrumento de coleta, só que aplicado em coletas/locais separados.
// --------------------------------------------------------------------
function criarPerguntasItingaMaranhao() {
  return [
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Se a eleição para Presidente da República fosse hoje, em qual destes candidatos você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q2",
      tipo: "single_choice",
      texto: "Pensando no segundo turno, entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      id: "q3",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Governador do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q4",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Governador do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q5",
      tipo: "single_choice",
      texto: "Pensando no segundo turno, entre Orleans Brandão e Eduardo Braide, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "governador2Turno",
    },
    {
      id: "q6",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senador do Estado do Maranhão, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q7",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Federal do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q8",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Federal do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q9",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q10",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q11",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova a administração da atual prefeita {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
  ];
}

const PERGUNTAS_SEMANTICAS_ITINGA_MARANHAO = {
  presidente1Turno: "q1",
  presidente2Turno: "q2",
  governadorAberta: "q3",
  governadorEstimulada: "q4",
  governador2Turno: "q5",
  senado: "q6",
  depFederalAberta: "q7",
  depFederalEstimulada: "q8",
  depEstadualAberta: "q9",
  depEstadualEstimulada: "q10",
  avaliacaoPrefeito: "q11",
};

// Candidatos estaduais/nacionais para Itinga do Maranhão e seus povoados —
// igual à base do MA, mas adiciona governador2Turno (Orleans Brandão x
// Eduardo Braide), que os demais municípios do MA não perguntam.
const CANDIDATOS_ITINGA_MARANHAO = {
  ...CANDIDATOS_ESTADUAIS_MARANHAO,
  governador2Turno: [
    { id: "orleans_brandao", texto: "Orleans Brandão" },
    { id: "eduardo_braide", texto: "Eduardo Braide" },
  ],
  deputadoFederal: [
    { id: "larissa_dp", texto: "Larissa DP" },
    { id: "josivaldo_jp", texto: "Josivaldo JP" },
    { id: "amanda_gentil", texto: "Amanda Gentil" },
    { id: "mariana_carvalho", texto: "Mariana Carvalho" },
    { id: "ze_carlos_do_pt", texto: "Zé Carlos do PT" },
    { id: "marreca_filho", texto: "Marreca Filho" },
    { id: "pedro_lucas", texto: "Pedro Lucas" },
    { id: "bira_do_pindare", texto: "Bira do Pindaré" },
    { id: "iracema_vale", texto: "Iracema Vale" },
  ],
  deputadoEstadual: [
    { id: "ricardo_arruda", texto: "Ricardo Arruda" },
    { id: "ulisses_goncalves", texto: "Ulisses Gonçalves" },
    { id: "ze_inacio_do_pt", texto: "Zé Inácio do PT" },
    { id: "vanessa_marreca", texto: "Vanessa Marreca" },
    { id: "segundo", texto: "Segundo" },
  ],
};

// --------------------------------------------------------------------
// Questionário — Campestre do Maranhão (MA) e seus povoados (Cabeceira
// Grande, Cachimbeiro, Vila Nova). Instrumento próprio enviado pelo
// cliente: em vez da avaliação separada Lula/governo estadual do padrão
// MA, tem só UMA avaliação no topo ("gestão municipal", escala de 5
// pontos) e NÃO tem pergunta de aprovação binária do prefeito no fim —
// substituída por uma pergunta espontânea sobre o(a) próximo(a)
// prefeito(a) em 2028 (papel que outros municípios do MA tratam como
// "q13" extra, aqui é a própria q11). Também tem espontânea de
// Presidente antes da estimulada, que o padrão MA não tem. Compartilhado
// pelos 4 (sede + 3 povoados) porque é o mesmo instrumento de coleta, só
// que aplicado em coletas/locais separados — ver
// [[workflow-novo-municipio]] no padrão de Itinga do Maranhão acima.
//
// Único instrumento do app que coleta "PERFIL DO ENTREVISTADO" (sexo,
// bairro, faixa etária) — os demais municípios não pedem esse recorte
// (ver README, seção "Ainda não coberto"). Os 3 campos de perfil ficam
// com ids próprios (fora da numeração q1..q11 do cliente, que só começa
// na pergunta de avaliação) e `semNSNO: true`, porque o pesquisador
// sempre sabe/observa essas respostas — oferecer "Não sabe/Não opinou"
// nelas não faz sentido. Não têm papel em `perguntasSemanticas`: ficam
// gravadas em `public.respostas` como qualquer outra pergunta, prontas
// para cruzamento manual, mas sem painel dedicado em dashboard/relatório
// (que só resolve perguntas por papel semântico) até que isso seja pedido.
// --------------------------------------------------------------------
function criarPerguntasCampestreMaranhao() {
  return [
    {
      id: "perfil_sexo",
      tipo: "single_choice",
      texto: "Sexo do(a) entrevistado(a)",
      obrigatoria: true,
      randomize: false,
      semNSNO: true,
      opcoes: [
        { id: "masculino", texto: "Masculino" },
        { id: "feminino", texto: "Feminino" },
      ],
    },
    {
      id: "perfil_bairro",
      tipo: "single_choice",
      texto: "Bairro do(a) entrevistado(a)",
      obrigatoria: true,
      randomize: false,
      semNSNO: true,
      opcoes: [
        { id: "centro", texto: "Centro" },
        { id: "torre", texto: "Torre" },
        { id: "alto_da_bela_vista", texto: "Alto da Bela Vista" },
        { id: "alfredo_santos", texto: "Alfredo Santos" },
        { id: "santa_monica", texto: "Santa Mônica" },
        { id: "sao_raimundo", texto: "São Raimundo" },
        { id: "cabeceira_verde", texto: "Cabeceira Verde" },
        { id: "primavera", texto: "Primavera" },
        { id: "vila_macedo", texto: "Vila Macedo" },
      ],
    },
    {
      id: "perfil_faixa_etaria",
      tipo: "single_choice",
      texto: "Faixa etária do(a) entrevistado(a)",
      obrigatoria: true,
      randomize: false,
      semNSNO: true,
      opcoes: [
        { id: "16_a_24", texto: "16 a 24 anos" },
        { id: "25_a_39", texto: "25 a 39 anos" },
        { id: "40_a_50", texto: "40 a 50 anos" },
        { id: "51_a_60", texto: "51 a 60 anos" },
        { id: "acima_de_60", texto: "Acima de 60 anos" },
      ],
    },
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Como você avalia a atual gestão municipal?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otima", texto: "Ótima", valorNum: 5 },
        { id: "boa", texto: "Boa", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessima", texto: "Péssima", valorNum: 1 },
      ],
    },
    {
      id: "q2",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Presidente da República?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q3",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Presidente da República?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q4",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Governador(a) do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q5",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Governador(a) do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q6",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senador(a) do Estado do Maranhão, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q7",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Federal?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q8",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Federal?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q9",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Estadual?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q10",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Estadual?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q11",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você votaria para prefeito(a) de Campestre do Maranhão-MA?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ];
}

// Mapa semântico de Campestre do Maranhão: só "avaliacaoPrefeito" entre as
// avaliações (não há avaliação separada de governo federal/estadual aqui),
// sem presidente2Turno/governador2Turno (não perguntados). q2 (presidente
// espontânea) e q11 (próximo prefeito 2028) ficam de fora do mapa — mesmo
// padrão de q13 extra nos demais municípios do MA: coletado, mas sem
// papel semântico exibido em dashboard/relatório.
const PERGUNTAS_SEMANTICAS_CAMPESTRE_MARANHAO = {
  avaliacaoPrefeito: "q1",
  presidente1Turno: "q3",
  governadorAberta: "q4",
  governadorEstimulada: "q5",
  senado: "q6",
  depFederalAberta: "q7",
  depFederalEstimulada: "q8",
  depEstadualAberta: "q9",
  depEstadualEstimulada: "q10",
};

// Candidatos estaduais/nacionais para Campestre do Maranhão e seus povoados
// — mesma base do MA (presidente/governador/senado batem com
// CANDIDATOS_ESTADUAIS_MARANHAO), com deputado federal/estadual próprios
// do instrumento enviado pelo cliente.
const CANDIDATOS_CAMPESTRE_MARANHAO = {
  ...CANDIDATOS_ESTADUAIS_MARANHAO,
  deputadoFederal: [
    { id: "amanda_gentil", texto: "Amanda Gentil" },
    { id: "fabio_macedo", texto: "Fábio Macedo" },
    { id: "hildo_rocha", texto: "Hildo Rocha" },
    { id: "josivaldo_jp", texto: "Josivaldo JP" },
    { id: "larissa_dp", texto: "Larissa DP" },
    { id: "pedro_lucas", texto: "Pedro Lucas" },
    { id: "vinicius_ferro", texto: "Vinícius Ferro" },
  ],
  deputadoEstadual: [
    { id: "antonio_pereira", texto: "Antônio Pereira" },
    { id: "sebastiao_madeira", texto: "Sebastião Madeira" },
    { id: "maria_clara_macedo", texto: "Maria Clara Macedo" },
    { id: "ricardo_sedel", texto: "Ricardo Sedel" },
    { id: "ricardo_arruda", texto: "Ricardo Arruda" },
    { id: "claudio_cunha", texto: "Cláudio Cunha" },
    { id: "machinha", texto: "Machinha" },
    { id: "paulo_case", texto: "Paulo Casé" },
  ],
};

// --------------------------------------------------------------------
// Questionário — João Lisboa (MA). Instrumento próprio enviado pelo
// cliente: sem avaliação de governo Lula/estadual, sem espontânea de
// Presidente/Governador/Senado (só estimuladas), mas com 2º turno de
// Presidente e de Governador; espontâneas apenas para Deputado Federal e
// Estadual; fecha com aprovação binária do prefeito. O instrumento do
// cliente pula o número 6 (vai de 5 para 7) — aqui os ids são sequenciais,
// q1..q10; a correspondência é feita por papel em `perguntasSemanticas`.
// --------------------------------------------------------------------
function criarPerguntasJoaoLisboaMaranhao() {
  return [
    {
      id: "q1",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Presidente da República?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "presidente",
    },
    {
      id: "q2",
      tipo: "single_choice",
      texto: "Pensando no segundo turno, entre Lula e Flávio Bolsonaro, em quem você votaria?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "presidente2Turno",
    },
    {
      id: "q3",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Governador do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "governador",
    },
    {
      id: "q4",
      tipo: "single_choice",
      texto:
        "Pensando no segundo turno, entre Orleans Brandão e Eduardo Braide, em quem você votaria para Governador do Estado do Maranhão?",
      obrigatoria: true,
      randomize: false,
      opcoesRef: "governador2Turno",
    },
    {
      id: "q5",
      tipo: "two_votes",
      texto:
        "Considerando que neste ano você terá a opção de escolher dois candidatos para o Senador do Estado do Maranhão, qual seria seu primeiro e segundo voto se a eleição ocorresse hoje?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "senado",
      regraVotoDuplicado: "proibirMesmoCandidatoRealNosDoisVotos",
    },
    {
      id: "q6",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado Federal do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q7",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Federal do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoFederal",
    },
    {
      id: "q8",
      tipo: "open_text",
      texto: "Se a eleição fosse hoje, em quem você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
    {
      id: "q9",
      tipo: "single_choice",
      texto: "Em qual destes candidatos você votaria para Deputado(a) Estadual do Estado do Maranhão?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "deputadoEstadual",
    },
    {
      id: "q10",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova a administração do atual prefeito {{prefeito}}?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
  ];
}

const PERGUNTAS_SEMANTICAS_JOAO_LISBOA_MARANHAO = {
  presidente1Turno: "q1",
  presidente2Turno: "q2",
  governadorEstimulada: "q3",
  governador2Turno: "q4",
  senado: "q5",
  depFederalAberta: "q6",
  depFederalEstimulada: "q7",
  depEstadualAberta: "q8",
  depEstadualEstimulada: "q9",
  avaliacaoPrefeito: "q10",
};

// Presidente/Governador/Senado batem 1:1 com CANDIDATOS_ESTADUAIS_MARANHAO
// (ordem diferente, irrelevante porque as estimuladas são randomize: true);
// governador2Turno (Orleans Brandão x Eduardo Braide) e deputados são
// próprios do instrumento enviado pelo cliente.
const CANDIDATOS_JOAO_LISBOA_MARANHAO = {
  ...CANDIDATOS_ESTADUAIS_MARANHAO,
  governador2Turno: [
    { id: "orleans_brandao", texto: "Orleans Brandão" },
    { id: "eduardo_braide", texto: "Eduardo Braide" },
  ],
  deputadoFederal: [
    { id: "rubens_junior", texto: "Rubens Júnior" },
    { id: "josivaldo_jp", texto: "Josivaldo JP" },
    { id: "larissa_dp", texto: "Larissa DP" },
    { id: "pedro_lucas", texto: "Pedro Lucas" },
    { id: "mariana_carvalho", texto: "Mariana Carvalho" },
    { id: "hildo_rocha", texto: "Hildo Rocha" },
    { id: "nilson_takashi", texto: "Nilson Takashi" },
    { id: "cleber_verde", texto: "Cléber Verde" },
  ],
  deputadoEstadual: [
    { id: "sebastiao_madeira", texto: "Sebastião Madeira" },
    { id: "antonio_pereira", texto: "Antônio Pereira" },
    { id: "tiago_fernandes", texto: "Tiago Fernandes" },
    { id: "janaina_ramos", texto: "Janaína Ramos" },
    { id: "franca_do_macaquinho", texto: "França do Macaquinho" },
    { id: "manchinha", texto: "Manchinha" },
    { id: "maria_clara_macedo", texto: "Maria Clara Macedo" },
    { id: "claudio_cunha", texto: "Cláudio Cunha" },
    { id: "keke_teixeira", texto: "Kekê Teixeira" },
    { id: "assis_ramos", texto: "Assis Ramos" },
    { id: "paulo_case", texto: "Paulo Casé" },
  ],
};

// --------------------------------------------------------------------
// Fábrica — pesquisa municipal / cenário 2028 (Maranhão). Instrumento
// próprio dos municípios em que o cliente pediu uma abordagem nova, SEPARADA
// de qualquer coleta anterior da cidade: por isso cada uma recebe um
// `municipio` próprio (ex.: "João Lisboa - Municipal 2028"). `municipio` é a
// chave única de tudo (entrevistas, dashboard, relatório); reaproveitar o nome
// de uma coleta anterior misturaria as bases.
//
// Ids sequenciais (q1..qN); a correspondência com o instrumento do cliente é
// feita por `papel` (mapaSemantico). Todas as estimuladas recebem "Não sabe /
// Não opinou" automaticamente (motor). Só `avaliacaoPrefeito` (escala de 5
// pontos) é conhecido pelo dashboard; os demais papéis servem ao relatório
// Excel (o dashboard os ignora).
//
// Variações entre municípios: nº de simulações (um oponente por simulação,
// sempre contra o 1º nome de `prefeito2028`, o atual), pergunta aberta do
// principal problema administrativo, e a ordem das opções de rede social.
// --------------------------------------------------------------------
const REDES_SOCIAIS_MUNICIPAL_2028 = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  youtube: "YouTube",
  kwai: "Kwai",
};

function criarPerguntasMunicipal2028MA(cidadeUF, { simulacoesContra, problemaAdministrativo = false, ordemRedes }) {
  const abertaComAtalhos = { tipo: "open_text", obrigatoria: true, maxLength: 120, atalhos: ["Não sabe", "Não opinou", "Nenhum"] };
  const letras = simulacoesContra.map((_, i) => String.fromCharCode(65 + i));
  const simulacoes = letras.map((letra) => ({
    papel: `simulacao${letra}`,
    tipo: "single_choice",
    texto: `Simulação ${letra} — Se, nas eleições municipais de 2028, o cenário político para prefeito de ${cidadeUF} fosse apenas estes dois nomes, em quem você votaria?`,
    obrigatoria: true,
    randomize: true,
    opcoesRef: `simulacao${letra}`,
  }));
  const perguntas = [
    {
      papel: "avaliacaoPrefeito",
      tipo: "single_choice",
      texto: "De modo geral, como você avalia a administração municipal atual?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "otima", texto: "Ótima", valorNum: 5 },
        { id: "boa", texto: "Boa", valorNum: 4 },
        { id: "regular", texto: "Regular", valorNum: 3 },
        { id: "ruim", texto: "Ruim", valorNum: 2 },
        { id: "pessima", texto: "Péssima", valorNum: 1 },
      ],
    },
    {
      papel: "aprovacaoPrefeito",
      tipo: "single_choice",
      // {{prefeito}} é substituído em tempo de execução por config.prefeitoAtual
      texto: "Você aprova ou desaprova o desempenho de {{prefeito}} como prefeito municipal?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "aprova", texto: "Aprova" },
        { id: "desaprova", texto: "Desaprova" },
      ],
    },
    {
      papel: "vereadorMaisAtuante",
      tipo: "single_choice",
      texto: `Na sua visão política, qual dos vereadores você considera o mais atuante na Câmara Municipal de ${cidadeUF}?`,
      obrigatoria: true,
      randomize: true,
      opcoesRef: "vereadoresAtuais",
    },
    {
      papel: "prefeito2028Aberta",
      ...abertaComAtalhos,
      texto: `Em relação às eleições municipais de 2028, quem você queria que fosse candidato(a) a prefeito(a) de ${cidadeUF}?`,
    },
    {
      papel: "prefeito2028Estimulada",
      tipo: "single_choice",
      texto: `Se os candidatos fossem estes seguintes nomes, em quem você votaria para prefeito(a) de ${cidadeUF}?`,
      obrigatoria: true,
      randomize: true,
      opcoesRef: "prefeito2028",
    },
    ...simulacoes,
    {
      papel: "vice2028Aberta",
      ...abertaComAtalhos,
      texto: `Na sua opinião, quem você acha que seria um bom nome para ser vice-prefeito(a) de ${cidadeUF} em 2028?`,
    },
    {
      papel: "vereador2028Aberta",
      ...abertaComAtalhos,
      texto: `Em 2028, quem você queria eleito(a) ou reeleito(a) vereador(a) de ${cidadeUF}?`,
    },
    problemaAdministrativo && {
      papel: "problemaAdministrativoAberta",
      ...abertaComAtalhos,
      texto: `Qual o principal problema administrativo do município de ${cidadeUF}?`,
    },
    {
      papel: "grupoWhatsAppAberta",
      ...abertaComAtalhos,
      texto: `Na sua opinião, qual é o grupo de WhatsApp mais movimentado da cidade de ${cidadeUF}?`,
    },
    {
      papel: "veiculoComunicacao",
      tipo: "single_choice",
      texto: "Qual é o veículo de comunicação que você mais usa para se informar com as notícias do dia?",
      obrigatoria: true,
      randomize: false,
      opcoes: [
        { id: "redes_sociais", texto: "Redes sociais" },
        { id: "televisao", texto: "Televisão" },
        { id: "radio", texto: "Rádio" },
      ],
    },
    {
      papel: "redeSocial",
      tipo: "single_choice",
      texto: "Qual rede social você mais usa para se atualizar e interagir?",
      obrigatoria: true,
      randomize: false,
      opcoes: ordemRedes.map((id) => ({ id, texto: REDES_SOCIAIS_MUNICIPAL_2028[id] })),
    },
  ].filter(Boolean);
  return perguntas.map(({ papel, ...pergunta }, i) => ({ id: `q${i + 1}`, papel, ...pergunta }));
}

/** `prefeito2028[0]` é o atual (titular); cada simulação o coloca contra um
 *  dos ids de `simulacoesContra`, na ordem A, B, C... */
function criarPesquisaMunicipal2028MA({
  id, municipio, nome, cidadeUF, prefeitoAtual, vereadoresAtuais, prefeito2028, simulacoesContra,
  problemaAdministrativo, ordemRedes = ["whatsapp", "instagram", "tiktok", "facebook", "youtube", "kwai"],
  ativoParaColeta = true,
}) {
  const perguntas = criarPerguntasMunicipal2028MA(cidadeUF, { simulacoesContra, problemaAdministrativo, ordemRedes });
  const titular = prefeito2028[0];
  const candidatos = { vereadoresAtuais, prefeito2028 };
  simulacoesContra.forEach((idOponente, i) => {
    const oponente = prefeito2028.find((c) => c.id === idOponente);
    if (!oponente) throw new Error(`${municipio}: simulação contra "${idOponente}", que não está em prefeito2028`);
    candidatos[`simulacao${String.fromCharCode(65 + i)}`] = [titular, oponente];
  });
  return {
    id,
    pesquisa: { nome, municipio },
    ativoParaColeta,
    prefeitoAtual,
    NSNO_ID,
    NSNO_TEXTO,
    candidatos,
    perguntas,
    perguntasSemanticas: mapaSemantico(perguntas),
  };
}

// --------------------------------------------------------------------
// Pesquisa: São Bernardo (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_SAO_BERNARDO_MA = {
  id: "sao_bernardo_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral São Bernardo (MA) 2026",
    municipio: "São Bernardo",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Chico Carvalho",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "ze_carlos_da_caixa", texto: "Zé Carlos da Caixa" },
      { id: "fernando_braide", texto: "Fernando Braide" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "leandro_belo", texto: "Leandro Belo" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "gilvan_do_pt", texto: "Gilvan do PT" },
    ],
  },
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Magalhães de Almeida (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_MAGALHAES_ALMEIDA_MA = {
  id: "magalhaes_almeida_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Magalhães de Almeida (MA) 2026",
    municipio: "Magalhães de Almeida",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Nonato Carvalho",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "otelino_neto", texto: "Otelino Neto" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "dr_yglesio", texto: "Dr. Yglésio" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "ivo_resende", texto: "Ivo Resende" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "tulio_resende", texto: "Túlio Resende" },
      { id: "ana_do_gas", texto: "Ana do Gás" },
      { id: "aluisio_santos", texto: "Aluísio Santos" },
    ],
  },
  // q13 é exclusiva de Magalhães de Almeida (não faz parte do questionário
  // padrão do Maranhão, então não aparece em São Bernardo).
  perguntas: [
    ...criarPerguntasPadraoMaranhao(),
    {
      id: "q13",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Magalhães de Almeida?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ],
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Araioses (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_ARAIOSES_MA = {
  id: "araioses_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Araioses (MA) 2026",
    municipio: "Araioses",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Neto Carvalho",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "pedro_lucas_fernandes", texto: "Pedro Lucas Fernandes" },
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "paulo_case", texto: "Paulo Casé" },
      { id: "abigail_cunha", texto: "Abigail Cunha" },
      { id: "claudio_cunha", texto: "Cláudio Cunha" },
      { id: "adelson_soares", texto: "Adelson Soares" },
    ],
  },
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Tutóia (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_TUTOIA_MA = {
  id: "tutoia_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Tutóia (MA) 2026",
    municipio: "Tutóia",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Viriato Cardoso",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "larissa_dp", texto: "Larissa DP" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "ze_farias", texto: "Zé Farias" },
      { id: "paula_prata", texto: "Paula Prata" },
      { id: "claudia_coutinho", texto: "Cláudia Coutinho" },
    ],
  },
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Santa Quitéria do Maranhão (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_SANTA_QUITERIA_MA = {
  id: "santa_quiteria_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Santa Quitéria do Maranhão (MA) 2026",
    municipio: "Santa Quitéria do Maranhão",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Sâmia Moreira",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "dr_joel", texto: "Dr. Joel" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "ze_farias", texto: "Zé Farias" },
      { id: "junior_viana", texto: "Júnior Viana" },
      { id: "dino_aldenora_belo", texto: "Dino Aldenora Belo" },
    ],
  },
  // q13 é exclusiva de Santa Quitéria do Maranhão (não faz parte do
  // questionário padrão do Maranhão).
  perguntas: [
    ...criarPerguntasPadraoMaranhao(),
    {
      id: "q13",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Santa Quitéria do Maranhão?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ],
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Água Doce do Maranhão (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_AGUA_DOCE_DO_MARANHAO_MA = {
  id: "agua_doce_do_maranhao_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Água Doce do Maranhão (MA) 2026",
    municipio: "Água Doce do Maranhão",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Eliane Dias",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "pedro_lucas_fernandes", texto: "Pedro Lucas Fernandes" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "adriana_mascarenhas", texto: "Adriana Mascarenhas" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "adael_da_pesca", texto: "Adael da Pesca" },
      { id: "bira_do_pindare", texto: "Bira do Pindaré" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
    ],
    deputadoEstadual: [
      { id: "joao_igor", texto: "João Igor" },
      { id: "abigail_cunha", texto: "Abigail Cunha" },
      { id: "adelmo_soares", texto: "Adelmo Soares" },
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "dr_kaio_hortegal", texto: "Dr. Kaio Hortegal" },
      { id: "adriana_mendes", texto: "Adriana Mendes" },
      { id: "claudio_cunha", texto: "Cláudio Cunha" },
      { id: "bruna_pessoa", texto: "Bruna Pessoa" },
      { id: "antonio_pereira", texto: "Antônio Pereira" },
    ],
  },
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Chapadinha (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_CHAPADINHA_MA = {
  id: "chapadinha_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Chapadinha (MA) 2026",
    municipio: "Chapadinha",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Belezinha",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "fabiana_vilar", texto: "Fabiana Vilar" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
      { id: "larissa_dp", texto: "Larissa DP" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "dra_gisele_bezerra", texto: "Dra. Gisele Bezerra" },
      { id: "wandrian", texto: "Wandrian" },
      { id: "garreto", texto: "Garreto" },
    ],
    deputadoEstadual: [
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "catule", texto: "Catulé" },
      { id: "joao_igor", texto: "João Igor" },
      { id: "kaio_hortegal", texto: "Kaio Hortegal" },
      { id: "bruna_pessoa", texto: "Bruna Pessoa" },
      { id: "claudio_cunha", texto: "Cláudio Cunha" },
    ],
  },
  // q13 é exclusiva de Chapadinha (não faz parte do questionário padrão do
  // Maranhão), no mesmo formato já usado em Magalhães de Almeida e Santa
  // Quitéria do Maranhão.
  perguntas: [
    ...criarPerguntasPadraoMaranhao(),
    {
      id: "q13",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Chapadinha?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ],
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Brejo (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_BREJO_MA = {
  id: "brejo_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Brejo (MA) 2026",
    municipio: "Brejo",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Thâmara Castro",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "rubens_junior", texto: "Rubens Júnior" },
      { id: "junior_moraes", texto: "Júnior Moraes" },
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
      { id: "larissa_dp", texto: "Larissa DP" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "dra_gisele_bezerra", texto: "Dra. Gisele Bezerra" },
    ],
    deputadoEstadual: [
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "ze_farias", texto: "Zé Farias" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "catule", texto: "Catulé" },
      { id: "joao_igor", texto: "João Igor" },
      { id: "kaio_hortegal", texto: "Kaio Hortegal" },
      { id: "bruna_pessoa", texto: "Bruna Pessoa" },
    ],
  },
  // Sem pergunta municipal de 2028: o instrumento de Brejo termina na q12
  // (aprovação da prefeita), como em São Bernardo, Araioses e Tutóia.
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Mata Roma (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_MATA_ROMA_MA = {
  id: "mata_roma_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Mata Roma (MA) 2026",
    municipio: "Mata Roma",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Besaliel",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "rubens_junior", texto: "Rubens Júnior" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
      { id: "larissa_dp", texto: "Larissa DP" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "dra_gisele_bezerra", texto: "Dra. Gisele Bezerra" },
    ],
    deputadoEstadual: [
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "ze_farias", texto: "Zé Farias" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "catule", texto: "Catulé" },
      { id: "joao_igor", texto: "João Igor" },
      { id: "kaio_hortegal", texto: "Kaio Hortegal" },
      { id: "bruna_pessoa", texto: "Bruna Pessoa" },
      { id: "glinoel_garreto", texto: "Glinoel Garreto" },
    ],
  },
  // q13 é exclusiva de Mata Roma (não faz parte do questionário padrão do
  // Maranhão), no mesmo formato já usado em Magalhães de Almeida, Santa
  // Quitéria do Maranhão e Chapadinha.
  perguntas: [
    ...criarPerguntasPadraoMaranhao(),
    {
      id: "q13",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Mata Roma-MA?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ],
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Vargem Grande (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_VARGEM_GRANDE_MA = {
  id: "vargem_grande_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Vargem Grande (MA) 2026",
    municipio: "Vargem Grande",
  },
  // Coleta já encerrada neste município — some da tela de escolha de pesquisa
  // (js/inicio.js), mas segue disponível em dashboard/relatório para
  // consultar os dados já coletados (ver listarPesquisasParaColeta abaixo).
  ativoParaColeta: false,
  prefeitoAtual: "Preto",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "juliana", texto: "Juliana" },
      { id: "otelino_neto", texto: "Otelino Neto" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "fabiana_vilar", texto: "Fabiana Vilar" },
      { id: "erlanio_xavier", texto: "Erlânio Xavier" },
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
      { id: "larissa_dp", texto: "Larissa DP" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "dra_gisele_bezerra", texto: "Dra. Gisele Bezerra" },
    ],
    deputadoEstadual: [
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "ze_farias", texto: "Zé Farias" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "catule", texto: "Catulé" },
      { id: "antonio_pereira", texto: "Antônio Pereira" },
      { id: "joao_igor", texto: "João Igor" },
      { id: "kaio_hortegal", texto: "Kaio Hortegal" },
      { id: "bruna_pessoa", texto: "Bruna Pessoa" },
      { id: "glinoel_garreto", texto: "Glinoel Garreto" },
    ],
  },
  perguntas: criarPerguntasPadraoMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Itapecuru Mirim (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_ITAPECURU_MIRIM_MA = {
  id: "itapecuru_mirim_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Itapecuru Mirim (MA) 2026",
    municipio: "Itapecuru Mirim",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Filipe Marreca",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: {
    ...CANDIDATOS_ESTADUAIS_MARANHAO,
    deputadoFederal: [
      { id: "hildo_rocha", texto: "Hildo Rocha" },
      { id: "marreca", texto: "Marreca" },
      { id: "coroba", texto: "Coroba" },
      { id: "junior_lourenco", texto: "Júnior Lourenço" },
      { id: "bira_do_pindare", texto: "Bira do Pindaré" },
      { id: "dra_gisele_bezerra", texto: "Dra. Gisele Bezerra" },
      { id: "iracema_vale", texto: "Iracema Vale" },
      { id: "vinicius_ferro", texto: "Vinícius Ferro" },
      { id: "cleber_verde", texto: "Cléber Verde" },
      { id: "aldir_junior", texto: "Aldir Júnior" },
      { id: "fabiana_vilar", texto: "Fabiana Vilar" },
    ],
    deputadoEstadual: [
      { id: "neto_evangelista", texto: "Neto Evangelista" },
      { id: "vanessa_marreca", texto: "Vanessa Marreca" },
      { id: "aluisio_santos", texto: "Aluísio Santos" },
      { id: "tiago_fernandes", texto: "Tiago Fernandes" },
      { id: "dino_aldenora_belo", texto: "Dino do Aldenora Belo" },
      { id: "marcos_caldas", texto: "Marcos Caldas" },
      { id: "gleydson_resende", texto: "Gleydson Resende" },
      { id: "ana_do_gas", texto: "Ana do Gás" },
      { id: "junior_viana", texto: "Júnior Viana" },
      { id: "rui_jorge", texto: "Rui Jorge" },
    ],
  },
  // q13 é exclusiva de Itapecuru Mirim (não faz parte do questionário padrão
  // do Maranhão). O instrumento enviado pelo cliente citava "Mata Roma-MA"
  // no texto da Q13 (colado do questionário anterior) — corrigido aqui para
  // o município correto; conferir com o cliente antes de liberar o campo.
  perguntas: [
    ...criarPerguntasPadraoMaranhao(),
    {
      id: "q13",
      tipo: "open_text",
      texto:
        "Em relação às eleições municipais de 2028, quem você acha que seria um bom nome para ser o(a) próximo(a) prefeito(a) de Itapecuru Mirim-MA?",
      obrigatoria: true,
      maxLength: 120,
      atalhos: ["Não sabe", "Não opinou", "Nenhum"],
    },
  ],
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Itinga do Maranhão (MA) 2026 — sede + povoados Paulistão e
// Cajuapará. Mesmo instrumento de coleta (perguntas e candidatos) nos 3,
// mas cada um é uma coleta/pesquisa própria (municipio distinto), para que
// dashboard/relatório/admin tratem cada localidade separadamente.
// --------------------------------------------------------------------
const PESQUISA_ITINGA_MARANHAO_MA = {
  id: "itinga_maranhao_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Itinga do Maranhão (MA) 2026",
    municipio: "Itinga do Maranhão",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Paula do Quininha",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_ITINGA_MARANHAO },
  perguntas: criarPerguntasItingaMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_ITINGA_MARANHAO,
};

const PESQUISA_ITINGA_MARANHAO_PAULISTAO_MA = {
  id: "itinga_maranhao_paulistao_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Itinga do Maranhão - Povoado Paulistão (MA) 2026",
    municipio: "Itinga do Maranhão - Povoado Paulistão",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Paula do Quininha",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_ITINGA_MARANHAO },
  perguntas: criarPerguntasItingaMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_ITINGA_MARANHAO,
};

const PESQUISA_ITINGA_MARANHAO_CAJUAPARA_MA = {
  id: "itinga_maranhao_cajuapara_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Itinga do Maranhão - Povoado Cajuapará (MA) 2026",
    municipio: "Itinga do Maranhão - Povoado Cajuapará",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Paula do Quininha",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_ITINGA_MARANHAO },
  perguntas: criarPerguntasItingaMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_ITINGA_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: Campestre do Maranhão (MA) 2026 — sede + povoados Cabeceira
// Grande, Cachimbeiro e Vila Nova. Mesmo instrumento de coleta (perguntas e
// candidatos) nos 4, mas cada um é uma coleta/pesquisa própria (municipio
// distinto), para que dashboard/relatório/admin tratem cada localidade
// separadamente.
// --------------------------------------------------------------------
const PESQUISA_CAMPESTRE_MARANHAO_MA = {
  id: "campestre_maranhao_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Campestre do Maranhão (MA) 2026",
    municipio: "Campestre do Maranhão",
  },
  ativoParaColeta: false,
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_CAMPESTRE_MARANHAO },
  perguntas: criarPerguntasCampestreMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_CAMPESTRE_MARANHAO,
};

const PESQUISA_CAMPESTRE_MARANHAO_CABECEIRA_GRANDE_MA = {
  id: "campestre_maranhao_cabeceira_grande_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Campestre do Maranhão - Povoado Cabeceira Grande (MA) 2026",
    municipio: "Campestre do Maranhão - Povoado Cabeceira Grande",
  },
  ativoParaColeta: false,
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_CAMPESTRE_MARANHAO },
  perguntas: criarPerguntasCampestreMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_CAMPESTRE_MARANHAO,
};

const PESQUISA_CAMPESTRE_MARANHAO_CACHIMBEIRO_MA = {
  id: "campestre_maranhao_cachimbeiro_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Campestre do Maranhão - Povoado Cachimbeiro (MA) 2026",
    municipio: "Campestre do Maranhão - Povoado Cachimbeiro",
  },
  ativoParaColeta: false,
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_CAMPESTRE_MARANHAO },
  perguntas: criarPerguntasCampestreMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_CAMPESTRE_MARANHAO,
};

const PESQUISA_CAMPESTRE_MARANHAO_VILA_NOVA_MA = {
  id: "campestre_maranhao_vila_nova_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral Campestre do Maranhão - Povoado Vila Nova (MA) 2026",
    municipio: "Campestre do Maranhão - Povoado Vila Nova",
  },
  ativoParaColeta: false,
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_CAMPESTRE_MARANHAO },
  perguntas: criarPerguntasCampestreMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_CAMPESTRE_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: João Lisboa (MA) 2026
// --------------------------------------------------------------------
const PESQUISA_JOAO_LISBOA_MA = {
  id: "joao_lisboa_ma",
  pesquisa: {
    nome: "Pesquisa Eleitoral João Lisboa (MA) 2026",
    municipio: "João Lisboa",
  },
  ativoParaColeta: false,
  prefeitoAtual: "Dr. Fábio Holanda",
  NSNO_ID,
  NSNO_TEXTO,
  candidatos: { ...CANDIDATOS_JOAO_LISBOA_MARANHAO },
  perguntas: criarPerguntasJoaoLisboaMaranhao(),
  perguntasSemanticas: PERGUNTAS_SEMANTICAS_JOAO_LISBOA_MARANHAO,
};

// --------------------------------------------------------------------
// Pesquisa: João Lisboa (MA) — municipal / cenário 2028 (ENCERRADA).
// Pesquisa à parte da "João Lisboa" acima (intenção de voto 2026, encerrada).
// --------------------------------------------------------------------
const PESQUISA_JOAO_LISBOA_MUNICIPAL_2028_MA = criarPesquisaMunicipal2028MA({
  id: "joao_lisboa_municipal_2028_ma",
  municipio: "João Lisboa - Municipal 2028",
  nome: "Pesquisa Municipal João Lisboa (MA) — Cenário 2028",
  cidadeUF: "João Lisboa-MA",
  prefeitoAtual: "Fábio Holanda",
  ativoParaColeta: false,
  vereadoresAtuais: [
    { id: "roni_marcelino", texto: "Roni Marcelino" },
    { id: "meuryane_bezerra", texto: "Meuryane Bezerra" },
    { id: "geneilson_dourado", texto: "Geneilson Dourado" },
    { id: "marcones_oliveira", texto: "Marcones Oliveira" },
    { id: "berlande", texto: "Berlande" },
    { id: "carla_rocha", texto: "Carla Rocha" },
    { id: "evaldo_seledor", texto: "Evaldo Seledor" },
    { id: "joao_filho", texto: "João Filho" },
    { id: "prof_eva_magda", texto: "Prof. Eva Magda" },
    { id: "jackson_rocha", texto: "Jackson Rocha" },
    { id: "jose_do_valdimiro", texto: "José do Valdimiro" },
  ],
  prefeito2028: [
    { id: "fabio_holanda", texto: "Fábio Holanda" },
    { id: "branco_diorgenes", texto: "Branco Diorgenes" },
    { id: "jairo_madeira", texto: "Jairo Madeira" },
    { id: "roni_marcelino", texto: "Roni Marcelino" },
  ],
  simulacoesContra: ["branco_diorgenes", "jairo_madeira", "roni_marcelino"],
});

// --------------------------------------------------------------------
// Pesquisa: São João do Paraíso (MA) — municipal / cenário 2028 (coleta
// ENCERRADA). 2 simulações, com pergunta aberta do principal problema
// administrativo; rede social lista Kwai antes de YouTube (ordem do cliente).
// --------------------------------------------------------------------
const PESQUISA_SAO_JOAO_DO_PARAISO_MA = criarPesquisaMunicipal2028MA({
  id: "sao_joao_do_paraiso_ma",
  municipio: "São João do Paraíso",
  nome: "Pesquisa Municipal São João do Paraíso (MA) — Cenário 2028",
  cidadeUF: "São João do Paraíso-MA",
  prefeitoAtual: "Marcos Vinícius",
  ativoParaColeta: false,
  problemaAdministrativo: true,
  ordemRedes: ["whatsapp", "instagram", "tiktok", "facebook", "kwai", "youtube"],
  vereadoresAtuais: [
    { id: "preto_reis", texto: "Preto Reis" },
    { id: "carneiro", texto: "Carneiro" },
    { id: "leonardo_barros", texto: "Leonardo Barros" },
    { id: "marcilo_docin", texto: "Marcilo Docin" },
    { id: "dario_castro", texto: "Dário Castro" },
    { id: "rivaldo_rural", texto: "Rivaldo Rural" },
    { id: "marcos_andre", texto: "Marcos André" },
    { id: "jonson_milhomem", texto: "Jonson Milhomem" },
    { id: "manoel_do_sitio", texto: "Manoel do Sítio" },
  ],
  prefeito2028: [
    { id: "marcos_vinicius", texto: "Marcos Vinícius" },
    { id: "wener_araujo", texto: "Wener Araújo" },
    { id: "beto_regis", texto: "Beto Régis" },
  ],
  simulacoesContra: ["wener_araujo", "beto_regis"],
});

// --------------------------------------------------------------------
// Pesquisa: Praia Norte (TO) — eleição suplementar para prefeito(a) (coleta
// ENCERRADA em 27/11/2026). Instrumento de pergunta única. Sem papel conhecido pelo dashboard:
// apuração pelo relatório Excel.
// --------------------------------------------------------------------
const PESQUISA_PRAIA_NORTE_TO = (() => {
  const perguntas = [
    {
      id: "q1",
      papel: "prefeitoSuplementarEstimulada",
      tipo: "single_choice",
      texto: "Se a eleição suplementar para prefeito(a) de Praia Norte-TO fosse hoje, em qual destes nomes você votaria?",
      obrigatoria: true,
      randomize: true,
      opcoesRef: "prefeitoSuplementar",
    },
  ];
  return {
    id: "praia_norte_to",
    pesquisa: {
      nome: "Pesquisa Eleitoral Praia Norte (TO) — Eleição Suplementar",
      municipio: "Praia Norte",
    },
    ativoParaColeta: false,
    NSNO_ID,
    NSNO_TEXTO,
    candidatos: {
      prefeitoSuplementar: [
        { id: "dra_hellen", texto: "Dra. Hellen" },
        { id: "dil_do_moacir", texto: "Dil do Moacir" },
        { id: "ze_do_teodoro", texto: "Zé do Teodoro" },
        { id: "cabeca", texto: "Cabeça" },
      ],
    },
    perguntas,
    perguntasSemanticas: mapaSemantico(perguntas),
  };
})();

// --------------------------------------------------------------------
// Registro de pesquisas disponíveis + seleção ativa no aparelho.
// --------------------------------------------------------------------
const PESQUISAS_CONFIG = {
  sao_joao_do_paraiso_ma: PESQUISA_SAO_JOAO_DO_PARAISO_MA,
  praia_norte_to: PESQUISA_PRAIA_NORTE_TO,
  joao_lisboa_municipal_2028_ma: PESQUISA_JOAO_LISBOA_MUNICIPAL_2028_MA,
  carrasco_bonito_to: PESQUISA_CARRASCO_BONITO_TO,
  darcinopolis_to: PESQUISA_DARCINOPOLIS_TO,
  aguiarnopolis_to: PESQUISA_AGUIARNOPOLIS_TO,
  joao_lisboa_ma: PESQUISA_JOAO_LISBOA_MA,
  chapadinha_ma: PESQUISA_CHAPADINHA_MA,
  brejo_ma: PESQUISA_BREJO_MA,
  mata_roma_ma: PESQUISA_MATA_ROMA_MA,
  vargem_grande_ma: PESQUISA_VARGEM_GRANDE_MA,
  itapecuru_mirim_ma: PESQUISA_ITAPECURU_MIRIM_MA,
  itinga_maranhao_ma: PESQUISA_ITINGA_MARANHAO_MA,
  itinga_maranhao_paulistao_ma: PESQUISA_ITINGA_MARANHAO_PAULISTAO_MA,
  itinga_maranhao_cajuapara_ma: PESQUISA_ITINGA_MARANHAO_CAJUAPARA_MA,
  campestre_maranhao_ma: PESQUISA_CAMPESTRE_MARANHAO_MA,
  campestre_maranhao_cabeceira_grande_ma: PESQUISA_CAMPESTRE_MARANHAO_CABECEIRA_GRANDE_MA,
  campestre_maranhao_cachimbeiro_ma: PESQUISA_CAMPESTRE_MARANHAO_CACHIMBEIRO_MA,
  campestre_maranhao_vila_nova_ma: PESQUISA_CAMPESTRE_MARANHAO_VILA_NOVA_MA,
  sao_bernardo_ma: PESQUISA_SAO_BERNARDO_MA,
  magalhaes_almeida_ma: PESQUISA_MAGALHAES_ALMEIDA_MA,
  araioses_ma: PESQUISA_ARAIOSES_MA,
  tutoia_ma: PESQUISA_TUTOIA_MA,
  santa_quiteria_ma: PESQUISA_SANTA_QUITERIA_MA,
  agua_doce_do_maranhao_ma: PESQUISA_AGUA_DOCE_DO_MARANHAO_MA,
  araguaina: PESQUISA_ARAGUAINA,
  palmas: PESQUISA_PALMAS,
  gurupi: PESQUISA_GURUPI,
  porto_nacional: PESQUISA_PORTO_NACIONAL,
  paraiso: PESQUISA_PARAISO,
  piraque_to: PESQUISA_PIRAQUE_TO,
  araguatins_to: PESQUISA_ARAGUATINS_TO,
  xambioa_to: PESQUISA_XAMBIOA_TO,
};

const CHAVE_PESQUISA_SELECIONADA = "eleitoral_to_pesquisa_selecionada";

function listarPesquisasDisponiveis() {
  return Object.values(PESQUISAS_CONFIG);
}

/** Só as pesquisas com coleta em campo ainda aberta — usada na tela de
 *  escolha de pesquisa (js/inicio.js). Municípios já encerrados continuam em
 *  listarPesquisasDisponiveis() para dashboard/relatório/admin. */
function listarPesquisasParaColeta() {
  return listarPesquisasDisponiveis().filter((p) => p.ativoParaColeta !== false);
}

function obterIdPesquisaSelecionada() {
  if (typeof localStorage === "undefined") return null;
  const salvo = localStorage.getItem(CHAVE_PESQUISA_SELECIONADA);
  return PESQUISAS_CONFIG[salvo] ? salvo : null;
}

/** Grava a escolha do pesquisador no aparelho e ativa a pesquisa como window.PESQUISA_CONFIG. */
function definirPesquisaSelecionada(id) {
  if (!PESQUISAS_CONFIG[id]) return null;
  localStorage.setItem(CHAVE_PESQUISA_SELECIONADA, id);
  window.PESQUISA_CONFIG = PESQUISAS_CONFIG[id];
  return PESQUISAS_CONFIG[id];
}

function limparPesquisaSelecionada() {
  if (typeof localStorage !== "undefined") localStorage.removeItem(CHAVE_PESQUISA_SELECIONADA);
  window.PESQUISA_CONFIG = undefined;
}

/** Usado ao retomar uma entrevista: o questionário a aplicar é o do
 *  município gravado na própria entrevista, não o da seleção atual do
 *  aparelho (que pode ter mudado entre o início e a retomada). */
function encontrarPesquisaPorMunicipio(municipio) {
  return listarPesquisasDisponiveis().find((c) => c.pesquisa.municipio === municipio) || null;
}

if (typeof window !== "undefined") {
  window.PESQUISAS_CONFIG = PESQUISAS_CONFIG;
  window.listarPesquisasDisponiveis = listarPesquisasDisponiveis;
  window.listarPesquisasParaColeta = listarPesquisasParaColeta;
  window.obterIdPesquisaSelecionada = obterIdPesquisaSelecionada;
  window.definirPesquisaSelecionada = definirPesquisaSelecionada;
  window.limparPesquisaSelecionada = limparPesquisaSelecionada;
  window.encontrarPesquisaPorMunicipio = encontrarPesquisaPorMunicipio;

  const idSelecionado = obterIdPesquisaSelecionada();
  if (idSelecionado) window.PESQUISA_CONFIG = PESQUISAS_CONFIG[idSelecionado];
}

// Disponibiliza tanto como módulo ES quanto como global (window),
// para permitir uso simples via <script> comum sem bundler.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PESQUISAS_CONFIG };
}
