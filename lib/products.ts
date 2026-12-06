export type Plan = {
  name: string;
  price: string;
  period?: string;
  desc: string;
  features: string[];
  cta: string;
  highlight?: boolean;
};

export type Product = {
  slug: "nfse" | "iflow" | "invest";
  name: string;
  category: string;
  tagline: string;
  short: string;
  url: string;
  cta: string;
  priceHint: string;
  color: string; // hex
  colorRgb: string; // "r, g, b"
  gradient: string; // tailwind gradient classes
  icon: string;
  seoTitle: string;
  seoDescription: string;
  heroBadge: string;
  heroTitle: [string, string];
  heroText: string;
  highlights: string[];
  features: { title: string; text: string; icon: string }[];
  audiences: { title: string; text: string; icon: string }[];
  steps: { title: string; text: string }[];
  plans: Plan[];
  plansNote?: string;
  faq: { q: string; a: string }[];
  disclaimer?: string;
};

export const products: Product[] = [
  {
    slug: "nfse",
    name: "NFS-e ONE",
    category: "Notas fiscais & API",
    tagline: "Emissão de NFS-e no piloto automático",
    short:
      "Emissor de notas fiscais de serviço e API única no Padrão Nacional, já pronto para a Reforma Tributária.",
    url: "https://nfse.ideasfor.com.br/",
    cta: "Testar grátis por 30 dias",
    priceHint: "A partir de R$ 29,90/mês · 30 dias grátis",
    color: "#2563eb",
    colorRgb: "37, 99, 235",
    gradient: "from-blue-600 to-cyan-500",
    icon: "Receipt",
    seoTitle: "NFS-e ONE — Emissor de NFS-e e API Padrão Nacional | IdeasFor",
    seoDescription:
      "Emita NFS-e para MEI, Simples Nacional e empresas com cálculo automático de IBS, CBS e ISS, faturamento recorrente, lotes via Excel e API REST única. 30 dias grátis.",
    heroBadge: "Compatível com a Reforma Tributária (IBS / CBS)",
    heroTitle: ["Notas fiscais de serviço", "no piloto automático"],
    heroText:
      "Emita NFS-e de forma rápida e automatizada, integre seu sistema por uma única API e deixe o faturamento recorrente rodando sozinho.",
    highlights: [
      "Padrão Nacional (DPS / RTC) e Nota Paulistana",
      "IBS + CBS + ISS calculados automaticamente",
      "MEI emite em 100% dos municípios via SEFIN",
    ],
    features: [
      {
        icon: "ShieldCheck",
        title: "Blindado para a Reforma Tributária",
        text: "Calcula e segrega IBS e CBS no schema do Padrão Nacional (LC 214/2025), convivendo com o ISS durante toda a transição.",
      },
      {
        icon: "Repeat",
        title: "Faturamento recorrente automático",
        text: "Configure contratos uma vez. As notas são geradas na data certa, de mensal a anual, e o tomador pode receber um aviso por e-mail.",
      },
      {
        icon: "FileSpreadsheet",
        title: "Lotes de até 500 notas",
        text: "Importe uma planilha Excel ou CSV, valide linha por linha na tela e transmita tudo em segundo plano.",
      },
      {
        icon: "Code2",
        title: "Uma única API REST",
        text: "Envie um JSON padronizado e nós cuidamos da assinatura, do envio e do retorno de cada prefeitura.",
      },
      {
        icon: "Building2",
        title: "Áreas de trabalho isoladas",
        text: "Organize empresas, filiais ou clientes com permissões por usuário e tokens de API independentes.",
      },
      {
        icon: "BadgeCheck",
        title: "MEI e Simples Nacional",
        text: "Enquadramento automático: para MEI, roteamento à SEFIN Nacional e dispensa de destaque de IBS/CBS.",
      },
    ],
    audiences: [
      { icon: "User", title: "MEIs, autônomos e PMEs", text: "Emita notas sem a lentidão dos portais públicos e com gestão dos XMLs oficiais." },
      { icon: "Terminal", title: "Desenvolvedores e startups", text: "API REST simples e unificada para automatizar o faturamento fiscal do seu SaaS." },
      { icon: "Calculator", title: "Contadores e BPOs", text: "Vários clientes em áreas isoladas, emissão por procuração eletrônica e em lote." },
      { icon: "Blocks", title: "ERPs e plataformas", text: "Plugue um módulo completo de NFS-e sem manter integrações municipais." },
    ],
    steps: [
      { title: "Crie sua conta", text: "Em menos de 1 minuto, com 30 dias de teste grátis." },
      { title: "Cadastre o prestador", text: "CNPJ, inscrição municipal, regime tributário e certificado A1." },
      { title: "Emita", text: "Nota avulsa, planilha, API ou agendamento recorrente." },
      { title: "Pronto", text: "XML oficial e DANFSe disponíveis para baixar e imprimir." },
    ],
    plans: [
      {
        name: "Básico",
        price: "R$ 29,90",
        period: "/mês",
        desc: "Para autônomos e pequenos negócios",
        features: ["Até 90 notas/mês", "1 área de trabalho", "1 usuário", "1 prestador (CNPJ)", "Suporte por e-mail"],
        cta: "Assinar Básico",
      },
      {
        name: "Profissional",
        price: "R$ 59,90",
        period: "/mês",
        desc: "O equilíbrio perfeito para empresas",
        features: ["Até 200 notas/mês", "Áreas de trabalho ilimitadas", "Até 10 prestadores", "Até 10 usuários", "Suporte prioritário no WhatsApp"],
        cta: "Assinar Profissional",
        highlight: true,
      },
      {
        name: "Premium",
        price: "R$ 99,90",
        period: "/mês",
        desc: "Volume alto e controle total",
        features: ["Até 600 notas/mês", "Áreas de trabalho ilimitadas", "Até 30 prestadores", "Até 30 usuários", "Suporte por telefone e WhatsApp"],
        cta: "Assinar Premium",
      },
    ],
    plansNote: "Precisa de mais volume ou quer integrar via API? Temos planos sob medida.",
    faq: [
      {
        q: "O NFS-e ONE já está pronto para a Reforma Tributária?",
        a: "Sim. A plataforma calcula e segrega IBS e CBS no schema do Padrão Nacional (RTC) e na Nota Paulistana, convivendo com o ISS durante a transição.",
      },
      {
        q: "MEI pode emitir pelo NFS-e ONE?",
        a: "Pode. Para MEI, a emissão é roteada automaticamente para a SEFIN Nacional, que já funciona em 100% dos municípios, com as regras do DAS-MEI aplicadas.",
      },
      {
        q: "Em quais cidades posso emitir?",
        a: "MEI e optantes do Simples Nacional emitem pelo Padrão Nacional, em qualquer município. Para os demais regimes, hoje atendemos São Paulo, Rio de Janeiro, Brasília, Salvador, Campo Grande, Duque de Caxias e Belford Roxo.",
      },
      {
        q: "Preciso de certificado digital?",
        a: "Sim, um certificado A1 (e-CNPJ em .pfx ou .p12), importado de forma criptografada. Contadores podem emitir com o certificado da contabilidade via procuração eletrônica.",
      },
      {
        q: "Consigo emitir muitas notas de uma vez sem integrar?",
        a: "Sim. Baixe a planilha modelo, preencha no Excel ou Google Sheets e importe em Lotes de RPS: até 500 notas por vez, validadas antes do envio.",
      },
      {
        q: "Tem período de teste?",
        a: "Sim, 30 dias grátis e sem compromisso, com até 20 notas para testar.",
      },
    ],
  },
  {
    slug: "iflow",
    name: "iFlow",
    category: "Gestão de projetos & equipes",
    tagline: "Seu trabalho. Em fluxo.",
    short:
      "Projetos, tarefas e equipes em um só lugar, com Kanban, prazos, dashboard e histórico de tudo.",
    url: "https://iflow.ideasfor.com.br/",
    cta: "Experimentar o iFlow",
    priceHint: "Plano Free · comece grátis",
    color: "#7c3aed",
    colorRgb: "124, 58, 237",
    gradient: "from-violet-600 to-fuchsia-500",
    icon: "KanbanSquare",
    seoTitle: "iFlow — Gestão de projetos, tarefas e equipes com Kanban | IdeasFor",
    seoDescription:
      "Organize projetos, tarefas e equipes com Kanban, checklists, comentários, dashboard operacional e histórico de atividades. Plano grátis disponível.",
    heroBadge: "Plataforma SaaS de gestão de projetos e tarefas",
    heroTitle: ["Seu trabalho.", "Em fluxo."],
    heroText:
      "Organize projetos, tarefas e equipes em um só lugar. Trabalhe com Kanban, acompanhe prazos e tenha uma visão clara do que está acontecendo.",
    highlights: ["Kanban com arrastar e soltar", "Controle de tempo por tarefa", "Plano Free para sempre"],
    features: [
      { icon: "KanbanSquare", title: "Quadro Kanban", text: "A Fazer, Em Andamento, Revisão e Concluído, ou as colunas que você criar. Mova cards com arrastar e soltar." },
      { icon: "PanelRight", title: "Uma tarefa, todo o contexto", text: "Responsáveis, prazos, prioridades, checklists, comentários com @menções e anexos na gaveta da tarefa." },
      { icon: "LayoutDashboard", title: "Dashboard operacional", text: "Projetos ativos, tarefas abertas, taxa de conclusão, prazos próximos e atrasos sem abrir projeto por projeto." },
      { icon: "Timer", title: "Controle de tempo", text: "Inicie o cronômetro na tarefa ou lance as horas depois, e compare com a estimativa." },
      { icon: "Lock", title: "Workspaces e permissões", text: "Cada organização em seu workspace isolado, com papéis de Admin, Membro e Visualizador." },
      { icon: "Bell", title: "Histórico e notificações", text: "Saiba quem fez cada alteração e receba avisos quando for atribuído, mencionado ou adicionado a um projeto." },
    ],
    audiences: [
      { icon: "Code2", title: "Tecnologia e produto", text: "Desenvolvimento, melhorias e entregas em quadros visuais." },
      { icon: "Megaphone", title: "Marketing e comunicação", text: "Campanhas, conteúdo e prazos de lançamento em um só lugar." },
      { icon: "Headphones", title: "Operações e atendimento", text: "Solicitações internas com status de resolução claro." },
      { icon: "Briefcase", title: "Agências e escritórios", text: "Vários projetos e clientes, sem confusão." },
    ],
    steps: [
      { title: "Demanda", text: "Cadastre ideias e necessidades no quadro do projeto." },
      { title: "Tarefas", text: "Defina responsáveis, prazos, prioridades e checklists." },
      { title: "Execução", text: "Mova cards no Kanban e alinhe pelos comentários." },
      { title: "Entrega", text: "Acompanhe no dashboard e consulte o histórico." },
    ],
    plans: [
      { name: "Free", price: "R$ 0", period: "/sempre", desc: "Para autônomos e pequenos projetos", features: ["Até 3 projetos", "Quadro Kanban completo", "Tarefas com checklists"], cta: "Começar grátis", highlight: true },
    ],
    plansNote: "Planos para equipes maiores em breve. Precisa de mais? Fale com o nosso time.",
    faq: [
      { q: "O iFlow tem plano gratuito?", a: "Sim. O plano Free é gratuito para sempre, com até 3 projetos, Kanban completo e tarefas com checklists." },
      { q: "Os dados da minha empresa ficam separados?", a: "Sim. Cada organização opera em um workspace dedicado, com separação total de projetos, membros e tarefas, e controle de acesso por papel." },
      { q: "Consigo acompanhar o que mudou em cada tarefa?", a: "Sim. O histórico de atividades registra quem fez cada alteração e quando." },
      { q: "O que vem por aí?", a: "Automações de rotina ao mover cards ou concluir tarefas estão no roadmap." },
    ],
  },
  {
    slug: "invest",
    name: "Invest Pro",
    category: "Valuation & renda passiva",
    tagline: "Invista com o método dos grandes mestres",
    short:
      "Preço Teto de Bazin, Valor Justo de Graham, PEG de Lynch, Magic Formula e simuladores em segundos.",
    url: "https://invest.ideasfor.com.br/",
    cta: "Começar grátis",
    priceHint: "Grátis · entre com sua conta Google",
    color: "#0d9488",
    colorRgb: "13, 148, 136",
    gradient: "from-teal-600 to-emerald-500",
    icon: "TrendingUp",
    seoTitle: "Invest Pro — Preço Teto Bazin, Graham, Lynch e simuladores | IdeasFor",
    seoDescription:
      "Calcule o Preço Teto de Bazin, o Valor Justo de Graham, PEG Ratio de Lynch e Magic Formula, gerencie sua carteira e simule renda fixa e aposentadoria. Grátis.",
    heroBadge: "Valuation fundamentalista & renda passiva",
    heroTitle: ["Invista com a precisão", "dos grandes mestres"],
    heroText:
      "Abandone o achismo. Calcule o preço justo de ações e FIIs com regras claras de precificação e simule quanto falta para viver de renda.",
    highlights: ["Cotações da B3", "Análises salvas na nuvem", "Grátis por tempo indeterminado"],
    features: [
      { icon: "Coins", title: "Método Bazin", text: "Preço Teto máximo a pagar por uma ação ou FII para garantir o Dividend Yield que você deseja." },
      { icon: "Scale", title: "Fórmula de Graham", text: "Valor justo combinando Lucro por Ação e Valor Patrimonial por Ação com margem conservadora." },
      { icon: "Rocket", title: "Lynch e Magic Formula", text: "PEG Ratio para comparar preço e crescimento, e ROIC com Earnings Yield para achar boas empresas a bons preços." },
      { icon: "Wallet", title: "Carteira e alertas", text: "Ações, FIIs e renda fixa com preço médio, dividendos e rentabilidade, além de alertas de preço-alvo de compra e venda." },
      { icon: "Building", title: "FIIs e fluxo de caixa", text: "FIIs avaliados por rendimento e P/VP, e fluxo de caixa descontado (DCF) de ações para 5 anos e perpetuidade." },
      { icon: "PiggyBank", title: "Renda fixa e aposentadoria", text: "Compare CDB, LCI e LCA com IR regressivo e descubra quando alcança a liberdade financeira." },
    ],
    audiences: [
      { icon: "Sprout", title: "Quem está começando", text: "Aprenda as metodologias clássicas aplicando na prática." },
      { icon: "Wallet", title: "Investidor em dividendos", text: "Saiba o preço teto antes de comprar e proteja seu yield." },
      { icon: "LineChart", title: "Investidor de longo prazo", text: "Acompanhe carteira, preço médio e rentabilidade consolidada." },
      { icon: "Target", title: "Quem quer viver de renda", text: "Simule o patrimônio necessário e o tempo até a meta." },
    ],
    steps: [
      { title: "Entre com Google", text: "Sem cadastro longo e sem custo." },
      { title: "Escolha o ativo", text: "Ações e FIIs com cotações da B3." },
      { title: "Compare métodos", text: "Bazin, Graham, Lynch, Magic Formula e DCF lado a lado." },
      { title: "Decida com margem", text: "Veja a margem de segurança e salve suas análises." },
    ],
    plans: [
      { name: "Gratuito", price: "R$ 0", period: "/tempo indeterminado", desc: "Todas as metodologias e simuladores", features: ["Bazin, Graham, Lynch e Magic Formula", "Carteira de ações, FIIs e renda fixa", "Alertas de preço-alvo", "Simuladores de renda fixa e aposentadoria", "Histórico salvo na nuvem"], cta: "Começar grátis", highlight: true },
    ],
    faq: [
      { q: "O Invest Pro é gratuito?", a: "Sim, o uso é gratuito por tempo indeterminado. Basta entrar com sua conta Google." },
      { q: "Meus cálculos ficam salvos?", a: "Sim. Suas análises de ações, FIIs e renda fixa ficam salvas na nuvem e podem ser acessadas de qualquer lugar." },
      { q: "As análises são recomendações de investimento?", a: "Não. O Invest Pro é uma ferramenta quantitativa e educacional de apoio à decisão. Cada investidor deve avaliar seus objetivos, risco e horizonte." },
    ],
    disclaimer:
      "As informações e cálculos do Invest Pro têm caráter informativo e educacional e não constituem recomendação, oferta ou solicitação de compra ou venda de valores mobiliários.",
  },
];

export const getProduct = (slug: Product["slug"]) => products.find((p) => p.slug === slug)!;
