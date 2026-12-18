/** Evento global que seleciona uma aba de Especialidades (detail = ProcedureId). */
export const SELECT_PROCEDURE_EVENT = "select-procedure";

export type ProcedureId = "full-face" | "botox" | "z-lips";

export type Procedure = {
  id: ProcedureId;
  name: string;
  tagline: string;
  description: string;
  indications: string[];
  /** Números do card (face escura). PROVISÓRIO: confirmar com o Dr. Lorenzo. */
  stats: { session: string; recovery: string; result: string };
  image: string;
  areas: { title: string; text: string; image: string }[];
};

export const site = {
  doctor: {
    name: "Dr. Lorenzo Zachariades",
    shortName: "Lorenzo Zachariades",
    specialty: "Harmonização Facial",
    method: "Método Z",
    city: "Salvador, BA",
    copyrightYear: 2026,
    phoneDisplay: "(71) 9165-9080",
    instagram: "https://www.instagram.com/dr.zachariads",
    instagramHandle: "@dr.zachariads",
    // PROVISÓRIO: número de registro no conselho
    registry: "CRO-BA 00000",
  },

  nav: {
    specialties: {
      label: "Especialidades",
      aside: {
        title: "Atalhos",
        links: [
          { label: "Resultados", href: "#resultados" },
          { label: "Perguntas frequentes", href: "#faq" },
        ],
      },
    },
    method: {
      label: "Método Z",
      items: [
        { id: "metodo", title: "O Método Z", description: "O protocolo do Dr. Lorenzo, em quatro etapas.", href: "#metodo-z" },
        { id: "doutor", title: "Sobre o Dr. Lorenzo", description: "Formação, olhar e atendimento.", href: "#sobre" },
      ],
    },
    links: [{ label: "Contato", href: "#contato" }],
  },

  footer: {
    description: "Full Face, Botox e Z-Lips, planejados pelo Método Z.",
    doctorLinks: [
      { label: "Método Z", href: "#metodo-z" },
      { label: "Sobre", href: "#sobre" },
      { label: "Resultados", href: "#resultados" },
    ],
    careLinks: [
      { label: "Perguntas frequentes", href: "#faq" },
      { label: "Contato", href: "#contato" },
    ],
    rights: "Todos os direitos reservados.",
  },

  hero: {
    titleStart: "A arte de revelar\u00A0a",
    titleAccent: "sua melhor versão.",
    text: "Harmonização facial com assinatura. Cada traço planejado com precisão para realçar o que já é seu, com naturalidade e elegância.",
    cta: "Agendar avaliação",
    ctaMessage: "Olá! Gostaria de agendar uma avaliação com o Dr. Lorenzo.",
    image: "Dr. Lorenzo Zachariades de jaleco branco, sorrindo",
    photo: "/fotos/dr-lorenzo-1.png",
  },

  serviceCards: [
    { icon: "full-face", procedure: "full-face" as ProcedureId, title: "Full Face", text: "Harmonização completa, pensada para o equilíbrio do rosto inteiro.", href: "#especialidades" },
    { icon: "botox", procedure: "botox" as ProcedureId, title: "Botox", text: "Suaviza linhas de expressão preservando a naturalidade dos movimentos.", href: "#especialidades" },
    { icon: "z-lips", procedure: "z-lips" as ProcedureId, title: "Z-Lips", text: "Lábios desenhados sob medida, com contorno e volume proporcionais.", href: "#especialidades" },
    { icon: "metodo", title: "Método Z", text: "Guia cada etapa do tratamento, da avaliação ao retorno.", href: "#metodo-z" },
  ],

  results: {
    title: "Sem corte e sem cirurgia.",
    subtitle: "Arraste para comparar alguns resultados do Método Z.",
    disclaimer: "Resultados variam de pessoa para pessoa. Imagens publicadas com autorização do paciente.",
    cases: [
      { label: "Z-Lips", before: "Antes · Z-Lips", after: "Depois · Z-Lips" },
      { label: "Full Face", before: "Antes · Full Face", after: "Depois · Full Face" },
      { label: "Botox", before: "Antes · Botox", after: "Depois · Botox" },
    ],
  },

  specialties: {
    title: "Especialidades",
    subtitle: "Escolha o procedimento e veja as áreas tratadas.",
  },

  procedures: [
    {
      id: "full-face",
      name: "Full Face",
      tagline: "O rosto como um todo, em harmonia.",
      description:
        "Uma leitura completa das proporções do rosto, tratando cada região em conjunto para um resultado equilibrado, natural e coerente com a sua identidade.",
      indications: ["Perda de contorno facial", "Assimetrias", "Sinais de envelhecimento"],
      stats: { session: "1h30–2h", recovery: "Mesmo dia", result: "12–18 meses" },
      image: "Foto Full Face",
      areas: [
        { title: "Contorno Mandibular", text: "Define a linha da mandíbula para um perfil mais marcado e elegante.", image: "Mandíbula" },
        { title: "Projeção do Mento", text: "Equilibra o queixo em relação ao nariz e aos lábios.", image: "Mento" },
        { title: "Malar", text: "Devolve suporte às maçãs do rosto e ilumina o terço médio.", image: "Malar" },
      ],
    },
    {
      id: "botox",
      name: "Botox",
      tagline: "Expressão leve, sem perder a naturalidade.",
      description:
        "Aplicação precisa de toxina botulínica para suavizar linhas de expressão e prevenir rugas, mantendo a espontaneidade do seu rosto.",
      indications: ["Linhas na testa", "Rugas entre as sobrancelhas", "Pés de galinha"],
      stats: { session: "30–45 min", recovery: "Mesmo dia", result: "4–6 meses" },
      image: "Foto Botox",
      areas: [
        { title: "Testa", text: "Suaviza as linhas horizontais com movimento preservado.", image: "Testa" },
        { title: "Glabela", text: "Relaxa a região entre as sobrancelhas e a expressão de tensão.", image: "Glabela" },
        { title: "Pés de Galinha", text: "Atenua as linhas ao redor dos olhos com sutileza.", image: "Olhos" },
      ],
    },
    {
      id: "z-lips",
      name: "Z-Lips",
      tagline: "A assinatura do Método Z nos lábios.",
      description:
        "Técnica autoral de preenchimento labial com ácido hialurônico, que desenha contorno, volume e hidratação na medida exata do seu rosto.",
      indications: ["Lábios finos ou assimétricos", "Perda de contorno", "Desidratação labial"],
      stats: { session: "1h", recovery: "Mesmo dia", result: "12–18 meses" },
      image: "Foto Z-Lips",
      areas: [
        { title: "Contorno", text: "Redesenha a borda dos lábios com definição delicada.", image: "Contorno" },
        { title: "Volume", text: "Volume proporcional, sem excessos, respeitando sua anatomia.", image: "Volume" },
        { title: "Hidratação", text: "Lábios com viço e textura macia.", image: "Hidratação" },
      ],
    },
  ] satisfies Procedure[],

  method: {
    eyebrow: "Protocolo exclusivo",
    title: "Método Z",
    text: "O Método Z organiza o tratamento em quatro etapas, da primeira conversa ao retorno.",
    // PROVISÓRIO: etapas a confirmar com o Dr. Lorenzo
    steps: [
      { title: "Avaliação", text: "Uma conversa sem pressa e a análise detalhada das proporções do seu rosto." },
      { title: "Planejamento", text: "Um plano individual, com as áreas e os produtos certos para os seus objetivos." },
      { title: "Aplicação", text: "Procedimento executado com precisão, conforto e produtos de alto padrão." },
      { title: "Acompanhamento", text: "Retorno programado para avaliar a evolução e refinar cada detalhe." },
    ],
  },

  about: {
    eyebrow: "Sobre o especialista",
    title: "Dr. Lorenzo Zachariades",
    text: [
      "Especialista em Harmonização Facial, o Dr. Lorenzo dedica seu trabalho a resultados que respeitam a individualidade de cada rosto.",
      "Criador do Método Z, atende em Salvador com técnica apurada e um atendimento próximo e reservado.",
    ],
    // PROVISÓRIO: formação a confirmar
    credentials: ["Especialista em Harmonização Orofacial", "Criador do Método Z", "Atendimento em Salvador, BA"],
    image: "Retrato do Dr. Lorenzo Zachariades de camiseta preta",
    photo: "/fotos/dr-lorenzo-2.png",
  },

  testimonials: {
    title: "Quem viveu a experiência",
    // PROVISÓRIO: depoimentos de exemplo
    items: [
      { name: "Paciente A.", procedure: "Z-Lips", text: "Atendimento impecável do início ao fim. O resultado ficou natural, exatamente como eu queria." },
      { name: "Paciente B.", procedure: "Full Face", text: "Me senti acolhida e segura em cada etapa. O planejamento fez toda a diferença." },
      { name: "Paciente C.", procedure: "Botox", text: "Discreto, elegante e muito técnico. Recomendo de olhos fechados." },
    ],
  },

  faq: {
    title: "Perguntas frequentes",
    cta: "Ainda tem dúvidas? Fale no WhatsApp",
    ctaMessage: "Olá! Tenho uma dúvida sobre os procedimentos.",
    // PROVISÓRIO: fotos de cada pergunta (trocar `image` pelo texto do placeholder e preencher `src`)
    items: [
      { image: "Foto · Conforto no procedimento", q: "Os procedimentos doem?", a: "O desconforto é mínimo. Utilizamos anestésico tópico e técnicas que tornam a aplicação confortável." },
      { image: "Foto · Resultado duradouro", q: "Quanto tempo duram os resultados?", a: "Varia conforme o procedimento e o organismo. Em geral, o Botox dura de 4 a 6 meses e os preenchimentos de 12 a 18 meses." },
      { image: "Foto · Pós-procedimento", q: "Preciso de tempo de recuperação?", a: "Na maioria dos casos, você retoma a rotina no mesmo dia. Pequenos inchaços podem surgir nos primeiros dias." },
      { image: "Foto · Naturalidade", q: "O resultado fica artificial?", a: "O Método Z parte das suas proporções naturais. O objetivo é realçar, nunca transformar." },
      { image: "Foto · Consultório", q: "Como agendar uma avaliação?", a: "Pelo WhatsApp. A resposta traz os horários disponíveis e as orientações para a consulta." },
    ],
  },

  contact: {
    title: "Agende sua avaliação",
    text: "Atendimento com hora marcada em Salvador.",
    // PROVISÓRIO: endereço e horário
    address: "Endereço em breve · Salvador, BA",
    hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
    cta: "Falar no WhatsApp",
  },
};
