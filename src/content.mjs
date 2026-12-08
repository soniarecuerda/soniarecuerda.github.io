// All page text, in English and Brazilian Portuguese.
// Edit here and run `node build.mjs` to regenerate index.html and pt/index.html.

export const LINKEDIN = 'https://www.linkedin.com/in/sonia-recuerda/';
export const LETRICIA = 'https://letricia.com.br';

// Web3Forms access key: public by design, it only forwards form messages to Sònia's inbox without showing her address.
export const WEB3FORMS_KEY = 'aad90e45-6cc6-451f-a50d-b2484576caac';

// Images are hidden until Sònia sends them (photo and Letrícia store screenshot).
export const SHOW_IMAGES = { letricia: true, photo: true, aboutPhoto: 'assets/img/sonia-photo.jpg' }; // aboutPhoto: path under the site root (a .webp twin is used if present)

// Downloadable CV (path from the site root), or null to hide the button until the file is approved.
export const CV_FILE = {
  en: 'assets/cv/Sonia_Recuerda_CV_EN.pdf',
  pt: 'assets/cv/Sonia_Recuerda_CV_PT.pdf',
  otherEn: ' <a class="exp__cv-alt" href="assets/cv/Sonia_Recuerda_CV_PT.pdf" download>PT</a> · <a class="exp__cv-alt" href="assets/cv/Sonia_Recuerda_CV_ES.pdf" download>ES</a>',
  otherPt: ' <a class="exp__cv-alt" href="../assets/cv/Sonia_Recuerda_CV_EN.pdf" download>EN</a> · <a class="exp__cv-alt" href="../assets/cv/Sonia_Recuerda_CV_ES.pdf" download>ES</a>',
};

// false = search engines are asked not to index the site (noindex). Set to true when Sònia wants it public on Google.
export const INDEXABLE = true;

// Order of the countries in the map buttons (most recent first).
export const COUNTRY_ORDER = ['burkina', 'mozambique', 'france', 'colombia', 'brazil', 'spain', 'portugal', 'chile'];

export const content = {
  en: {
    lang: 'en',
    path: '/',
    meta: {
      title: 'Sònia Recuerda · Project & Operations Manager',
      description:
        'Project and operations manager based in Brazil. Planning, reporting, process documentation and onboarding, remotely, in English, Portuguese, Spanish and French.',
    },
    nav: {
      skip: 'Skip to content',
      services: 'Services',
      work: 'Work',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      langLabel: 'Language',
    },
    hero: {
      label: 'Project & Operations Manager',
      title: 'Clear plans, reliable data and reports people actually read.',
      lead: 'Six years running programmes and teams for international organisations, most recently two missions with Médecins Sans Frontières (MSF).',
      body: 'Open to full-time and contractor roles, and to project-based support. Remote from Brazil (UTC-3), in English, Portuguese, Spanish and French.',
      doorsLabel: 'Two ways in',
      doors: [
        { href: '#experience', kicker: "I'm hiring", title: 'Project & operations roles', text: 'Programme delivery, operations and people & operations. Employee or contractor (CNPJ), with overlap with US and European hours.', cta: 'See experience and CV' },
        { href: '#services', kicker: 'I need project support', title: 'A hand with one project', text: 'Coordination, reporting, process documentation and onboarding, per project or part-time.', cta: 'See services and samples' },
      ],
      liveHere: 'Today I live here',
      cta: "Let's talk",
      linkedin: 'LinkedIn',
    },
    map: {
      label: "Where I've lived and worked",
      meta: '8 countries · Based in Belo Horizonte, Brazil',
      svgTitle: 'World map of the countries where Sònia has worked',
      svgDesc:
        'Highlighted: Burkina Faso, Mozambique, France, Colombia, Brazil, Spain, Portugal and Chile. A dot marks Belo Horizonte, Brazil.',
      listLabel: 'Choose a country',
      caseLabel: 'Read the case',
      defaultTitle: 'Eight countries, four working languages',
      defaultText:
        'From community programmes in Mozambique and Burkina Faso to remote recruitment for a team in France. Tap a country to see what I did there.',
      countries: {
        burkina: {
          name: 'Burkina Faso',
          years: '2026',
          role: 'Health promotion, community engagement and social work manager',
          text: 'Médecins Sans Frontières (MSF). A team of 12 and four local partner associations.',
        },
        mozambique: {
          name: 'Mozambique',
          years: '2025',
          role: 'Exit strategy and handover',
          text: 'Médecins Sans Frontières (MSF). A team of 39 in three districts and the handover of 135 community health workers to the Ministry of Health.',
        },
        france: {
          name: 'France',
          years: '2023–2025',
          role: 'Humanitarian worker, then remote recruitment officer',
          text: "Refugee Women's Centre, a grassroots organisation supporting displaced women in Calais. Field work in 2023; remote recruitment and onboarding of 20–50 volunteers in 2024–2025.",
        },
        colombia: {
          name: 'Colombia',
          years: '2023–2024',
          role: 'Project Administration Support Officer',
          text: "Movimiento por la Paz (MPDL), a Spanish development NGO. A women's economic autonomy project in Tumaco.",
        },
        brazil: {
          name: 'Brazil',
          years: '2022–today',
          role: 'Community engagement, social projects and a brand I co-run',
          text: 'Participatory diagnostics in informal settlements in Belo Horizonte, social projects and Letrícia, a handmade ceramics brand.',
        },
        spain: {
          name: 'Spain',
          years: '2017–2022',
          role: 'Social projects in the Barcelona area',
          text: 'Fundació Pere Tarrés, the Spanish Red Cross and a city council.',
        },
        portugal: {
          name: 'Portugal',
          years: '2016–2017',
          role: 'Research internship',
          text: 'Erasmus internship at the University of Porto, supporting meta-analyses and social studies.',
        },
        chile: {
          name: 'Chile',
          years: '2015–2016',
          role: 'Studies and hostel reception',
          text: 'Final year of my psychology degree in Santiago, and reception and check-in at a hostel.',
        },
      },
    },
    services: {
      label: 'How I can help',
      title: 'What I can take off your plate',
      more: 'See examples of my work',
      items: [
        {
          title: 'Planning and coordination',
          text: 'Work plans, timelines and follow-up, so everyone knows what comes next and who is doing it.',
        },
        {
          title: 'Reporting and KPIs',
          text: 'Weekly, monthly and stakeholder reports, indicators and simple dashboards that show what is working and what is not.',
        },
        {
          title: 'Operations and budgets',
          text: 'Budget follow-up, purchase requests, supplier invoices and audit-ready files, in ERP systems or a well-kept spreadsheet.',
        },
        {
          title: 'Processes and documentation',
          text: 'Procedures, handover documents and guides that make work easy to repeat and easy to hand over.',
        },
        {
          title: 'Recruitment and onboarding',
          text: 'Job posts, interview scheduling and welcome packs. I have recruited and onboarded 20–50 volunteers remotely.',
        },
        {
          title: 'Surveys and data',
          text: 'Survey design, sampling, data collection on KoboToolbox and clear analysis to support decisions.',
        },
      ],
    },
    workPage: {
      title: 'Work · Sònia Recuerda',
      description: 'Selected work by Sònia Recuerda, starting with the online store migration for Letrícia, a handmade ceramics brand.',
      label: 'Work',
      heading: 'Things I have built and run',
      lead: 'Work you can open and look at. More will be added as it is finished.',
      tagReal: 'Real project',
      tagPractice: 'Practice project',
      ctaTitle: 'Want something like this for your team?',
      ctaText: 'Tell me what you need and I will get back to you within two working days.',
      ctaBtn: 'Get in touch',
      back: 'Back to home',
    },
    work: {
      label: 'Samples and side projects',
      letricia: {
        title: 'Letrícia: online store for a handmade ceramics brand',
        meta: 'Brazil · A brand I co-run · 2026',
        imageAlt: 'Home page of the Letrícia online store',
        caption: 'letricia.com.br · Nuvemshop · 2026',
        lead: "I moved the brand's online store from Squarespace to Nuvemshop, a platform built for Brazilian e-commerce, and redesigned it from scratch.",
        whatLabel: 'What I did',
        bullets: [
          'Platform research and choice (Squarespace, Shopify, Nuvemshop)',
          'Store design, navigation and product pages: ready-to-ship, made-to-order, the makers, how to order',
          'Store policies defined with the brand: delivery times, returns, custom pieces',
          'Domain migration with DNS setup and 301 redirects to keep existing links working, plus a Google Search Console review',
        ],
        link: 'Visit the store',
      },
      automation: {
        label: 'Practice project',
        title: 'Onboarding automation with no-code tools',
        meta: 'Airtable · Make · Gmail · Asana · Test data · 2026',
        lead: 'A new hire added in Airtable triggers, through Make, a welcome email in Gmail, an onboarding task in Asana and a status update.',
        text: 'It builds on how I ran remote recruitment and onboarding for 20–50 volunteers. It runs on test data only.',
        demo: 'Try the interactive demo',
        imageAlt: 'The Make scenario: Airtable trigger, Gmail welcome email, Asana task and status update',
      },
    },
    experience: {
      cv: 'Download CV (PDF)',
      caseLabel: 'Read the case',
      label: 'Experience',
      title: 'Where I have worked',
      items: [
        {
          meta: 'MSF · Burkina Faso · 2026',
          role: 'Community Engagement, Social Work & Health Promotion Manager',
          text: 'Médecins Sans Frontières (MSF). Ran the community engagement, health promotion and social work department of a hospital project: a team of 12 and four local partner associations, whose activities reached nearly 10,000 people in seven months. Planned and monitored the strategy with weekly to quarterly reporting, wrote a budgeted scale-up proposal that was approved, and set up a patient satisfaction survey from scratch.',
        },
        {
          meta: 'MSF · Mozambique · 2025',
          role: 'Community Engagement & Health Promotion Manager',
          text: 'Médecins Sans Frontières (MSF). Managed a team of 39 people across three districts, led the emergency response for internally displaced people and the handover of 135 community health workers to the Ministry of Health, with processes, tools and training materials documented.',
        },
        {
          meta: 'Remote · 2024–2025',
          role: 'Recruitment officer',
          text: "Refugee Women's Centre, a grassroots organisation supporting displaced women in France. Ran the full recruitment and onboarding cycle for 20–50 volunteers remotely, across time zones.",
        },
        {
          meta: 'France · 2023',
          role: 'Humanitarian worker',
          text: "Refugee Women's Centre, in Calais and Grande-Synthe. Shelter coordination, protection case follow-up with a KoboToolbox case database, and distributions.",
        },
        {
          meta: 'MPDL · Colombia · 2023–2024',
          role: 'Project Administration Support Officer',
          text: "Movimiento por la Paz (MPDL). An AECID-funded women's economic autonomy project in Tumaco: follow-up with community organisations, administration and logistics, and support to donor reporting.",
        },
        {
          meta: 'Providens · Brazil · 2024',
          role: 'Assistant project manager',
          text: 'A municipal social programme in Belo Horizonte: activity and budget tracking, progress reports and activity design.',
        },
        {
          meta: 'TETO · Brazil · 2022–2023',
          role: 'Community engagement coordinator',
          text: 'TETO Brasil, an NGO working in informal settlements. Coordinated participatory diagnostics in Belo Horizonte: data collection, volunteer mobilisation and reports.',
        },
        {
          meta: 'Spain · 2017–2022',
          role: 'Project manager and social projects',
          text: 'Project manager at Fundació Pere Tarrés (2021–2022): a municipally funded social project, with team management, onboarding, purchasing, invoices and audit documentation. Before that, the Spanish Red Cross and Cerdanyola city council, in the Barcelona area.',
        },
      ],
    },
    tools: {
      label: 'Tools & languages',
      toolsTitle: 'Tools',
      toolsText:
        'Excel, Power BI, ERP systems (purchasing and invoices), SharePoint, Asana, Trello, Notion, Airtable, Make, Google Workspace, Microsoft 365, KoboToolbox, HMIS, STATA, OpenStreetMap, Canva',
      langTitle: 'Languages',
      langText: 'Spanish and Catalan (native), Portuguese (C2), English (C1), French (B2)',
    },
    about: {
      label: 'About',
      title: "Hi, I'm Sònia.",
      photoAlt: 'Illustration of Sònia at her laptop with a cup of coffee, saying: Hi, I\'m Sònia. Welcome!',
      paragraphs: [
        "I spent over six years running programmes and teams with international organisations, including Médecins Sans Frontières, in Brazil, Colombia, Mozambique and Burkina Faso. That's where I learned to listen first, organise complex information and explain it simply.",
        "Today I bring that to project and operations work: planning, budgets, reporting, process documentation and onboarding. I'm based in Belo Horizonte, Brazil, and work remotely as an employee, a contractor or per project.",
      ],
      notes: [
        "Psychology degree and a master's in psychosocial intervention and research (UAB), postgraduate diploma in international cooperation projects (UOC) and Google Project Management Certificate.",
        'Languages: English, Portuguese, Spanish, Catalan and French.',
      ],
    },
    contact: {
      label: 'Contact',
      title: "Let's work together",
      text: "Hiring for a role or need a hand with a project? Tell me what you need and I'll get back to you within two working days.",
      reason: 'I am writing because',
      reasons: ["I'm hiring for a role", 'I need project support', 'Something else'],
      linkedin: 'LinkedIn',
      formTitle: 'Contact form',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thank you, your message has been sent. I will reply within two working days.',
      error: 'The message could not be sent. Please try again later or write to me on LinkedIn.',
      invalid: 'Please fill in every field and check your email address.',
      privacy: 'Messages are sent through Web3Forms. I only use your details to reply to you.',
      subject: 'New message from soniarecuerda.github.io',
    },
    footer: {
      copy: '© 2026 Sònia Recuerda',
      credits: 'Website designed by Sònia Recuerda · Illustrations by Letícia Naves',
      top: 'Back to top',
    },
  },

  pt: {
    lang: 'pt-BR',
    path: '/pt/',
    meta: {
      title: 'Sònia Recuerda · Gestora de Projetos e Operações',
      description:
        'Gestora de projetos e operações baseada no Brasil. Planejamento, relatórios, documentação de processos e onboarding, de forma remota, em português, inglês, espanhol e francês.',
    },
    nav: {
      skip: 'Pular para o conteúdo',
      services: 'Serviços',
      work: 'Trabalho',
      experience: 'Experiência',
      about: 'Sobre',
      contact: 'Contato',
      menu: 'Menu',
      close: 'Fechar',
      langLabel: 'Idioma',
    },
    hero: {
      label: 'Gestora de Projetos e Operações',
      title: 'Planos claros, dados confiáveis e relatórios que as pessoas realmente leem.',
      lead: 'Seis anos gerenciando programas e equipes em organizações internacionais, mais recentemente em duas missões com Médicos Sem Fronteiras (MSF).',
      body: 'Aberta a vagas CLT ou PJ e a apoio por projeto. Remota a partir do Brasil, em português, inglês, espanhol e francês.',
      doorsLabel: 'Duas portas de entrada',
      doors: [
        { href: '#experience', kicker: 'Estou contratando', title: 'Vagas de projetos e operações', text: 'Gestão de programas, operações e people & operations. CLT ou PJ, com horário compatível com os EUA e a Europa.', cta: 'Ver experiência e CV' },
        { href: '#services', kicker: 'Preciso de apoio', title: 'Uma mão em um projeto', text: 'Coordenação, relatórios, documentação de processos e onboarding, por projeto ou meio período.', cta: 'Ver serviços e exemplos' },
      ],
      liveHere: 'Hoje moro aqui',
      cta: 'Vamos conversar',
      linkedin: 'LinkedIn',
    },
    map: {
      label: 'Onde vivi e trabalhei',
      meta: '8 países · Baseada em Belo Horizonte, Brasil',
      svgTitle: 'Mapa-múndi dos países onde a Sònia já trabalhou',
      svgDesc:
        'Em destaque: Burkina Faso, Moçambique, França, Colômbia, Brasil, Espanha, Portugal e Chile. Um ponto marca Belo Horizonte, no Brasil.',
      listLabel: 'Escolha um país',
      caseLabel: 'Ler o caso (em inglês)',
      defaultTitle: 'Oito países, quatro idiomas de trabalho',
      defaultText:
        'De programas comunitários em Moçambique e Burkina Faso ao recrutamento remoto para uma equipe na França. Toque em um país para ver o que fiz lá.',
      countries: {
        burkina: {
          name: 'Burkina Faso',
          years: '2026',
          role: 'Gerente de promoção da saúde, engajamento comunitário e serviço social',
          text: 'Médicos Sem Fronteiras (MSF). Uma equipe de 12 pessoas e quatro associações locais parceiras.',
        },
        mozambique: {
          name: 'Moçambique',
          years: '2025',
          role: 'Estratégia de saída e transição',
          text: 'Médicos Sem Fronteiras (MSF). Uma equipe de 39 pessoas em três distritos e a transferência de 135 agentes comunitários de saúde para o Ministério da Saúde.',
        },
        france: {
          name: 'França',
          years: '2023–2025',
          role: 'Trabalhadora humanitária e, depois, responsável de recrutamento remota',
          text: 'Refugee Women’s Centre, organização de base que apoia mulheres deslocadas em Calais. Trabalho de campo em 2023; recrutamento e onboarding remotos de 20 a 50 voluntários em 2024–2025.',
        },
        colombia: {
          name: 'Colômbia',
          years: '2023–2024',
          role: 'Project Administration Support Officer (apoio à gestão administrativa do projeto)',
          text: 'Movimiento por la Paz (MPDL), ONG espanhola de desenvolvimento. Um projeto de autonomia econômica das mulheres em Tumaco.',
        },
        brazil: {
          name: 'Brasil',
          years: '2022–hoje',
          role: 'Engajamento comunitário, projetos sociais e uma marca da qual faço parte',
          text: 'Diagnósticos participativos em assentamentos informais de Belo Horizonte, projetos sociais e a Letrícia, uma marca de cerâmica feita à mão.',
        },
        spain: {
          name: 'Espanha',
          years: '2017–2022',
          role: 'Projetos sociais na região de Barcelona',
          text: 'Fundació Pere Tarrés, Cruz Vermelha Espanhola e uma prefeitura.',
        },
        portugal: {
          name: 'Portugal',
          years: '2016–2017',
          role: 'Estágio de pesquisa',
          text: 'Estágio Erasmus na Universidade do Porto, apoiando metanálises e estudos sociais.',
        },
        chile: {
          name: 'Chile',
          years: '2015–2016',
          role: 'Estudos e recepção de hostel',
          text: 'Último ano da graduação em Psicologia em Santiago, e recepção e check-in em um hostel.',
        },
      },
    },
    services: {
      label: 'Como posso ajudar',
      title: 'O que posso tirar das suas mãos',
      more: 'Ver exemplos do meu trabalho',
      items: [
        {
          title: 'Planejamento e coordenação',
          text: 'Planos de trabalho, cronogramas e acompanhamento, para que todos saibam o que vem a seguir e quem está fazendo o quê.',
        },
        {
          title: 'Relatórios e KPIs',
          text: 'Relatórios semanais, mensais e para stakeholders, indicadores e painéis simples que mostram o que funciona e o que não funciona.',
        },
        {
          title: 'Operações e orçamento',
          text: 'Acompanhamento de orçamento, requisições de compra, notas fiscais de fornecedores e arquivos prontos para auditoria, em ERP ou numa planilha bem cuidada.',
        },
        {
          title: 'Processos e documentação',
          text: 'Procedimentos, documentos de transição e guias que tornam o trabalho fácil de repetir e de passar adiante.',
        },
        {
          title: 'Recrutamento e onboarding',
          text: 'Anúncios de vagas, agendamento de entrevistas e kits de boas-vindas. Já recrutei e integrei de 20 a 50 voluntários de forma remota.',
        },
        {
          title: 'Pesquisas e dados',
          text: 'Desenho de pesquisas, amostragem, coleta de dados no KoboToolbox e análises claras para apoiar decisões.',
        },
      ],
    },
    workPage: {
      title: 'Trabalho · Sònia Recuerda',
      description: 'Trabalhos de Sònia Recuerda, começando pela migração da loja virtual da Letrícia, uma marca de cerâmica feita à mão.',
      label: 'Trabalho',
      heading: 'Coisas que construí e coloquei para funcionar',
      lead: 'Trabalhos que você pode abrir e explorar. Novos exemplos entram aqui assim que estiverem prontos.',
      tagReal: 'Projeto real',
      tagPractice: 'Projeto de prática',
      ctaTitle: 'Quer algo assim para a sua equipe?',
      ctaText: 'Me conte do que você precisa e eu respondo em até dois dias úteis.',
      ctaBtn: 'Entrar em contato',
      back: 'Voltar ao início',
    },
    work: {
      label: 'Exemplos e projetos paralelos',
      letricia: {
        title: 'Letrícia: loja virtual para uma marca de cerâmica feita à mão',
        meta: 'Brasil · Marca da qual faço parte · 2026',
        imageAlt: 'Página inicial da loja virtual da Letrícia',
        caption: 'letricia.com.br · Nuvemshop · 2026',
        lead: 'Migrei a loja virtual da marca do Squarespace para a Nuvemshop, uma plataforma feita para o e-commerce brasileiro, e redesenhei tudo do zero.',
        whatLabel: 'O que eu fiz',
        bullets: [
          'Pesquisa e escolha da plataforma (Squarespace, Shopify, Nuvemshop)',
          'Design da loja, navegação e páginas de produto: pronta entrega, por encomenda, quem faz, como encomendar',
          'Políticas da loja definidas com a marca: prazos de entrega, trocas e devoluções, peças personalizadas',
          'Migração do domínio com configuração de DNS e redirecionamentos 301 para manter os links funcionando, além de revisão no Google Search Console',
        ],
        link: 'Visitar a loja',
      },
      automation: {
        label: 'Projeto de prática',
        title: 'Automação de onboarding com ferramentas no-code',
        meta: 'Airtable · Make · Gmail · Asana · Dados de teste · 2026',
        lead: 'Uma nova contratação registrada no Airtable dispara, via Make, um e-mail de boas-vindas no Gmail, uma tarefa de onboarding no Asana e uma atualização de status.',
        text: 'Parte de como conduzi o recrutamento e o onboarding remotos de 20 a 50 voluntários. Funciona apenas com dados de teste.',
        demo: 'Testar a demo interativa',
        imageAlt: 'O cenário no Make: gatilho do Airtable, e-mail de boas-vindas no Gmail, tarefa no Asana e atualização de status',
      },
    },
    experience: {
      cv: 'Baixar CV (PDF)',
      caseLabel: 'Ler o caso (em inglês)',
      label: 'Experiência',
      title: 'Onde já trabalhei',
      items: [
        {
          meta: 'MSF · Burkina Faso · 2026',
          role: 'Gerente de engajamento comunitário, serviço social e promoção da saúde',
          text: 'Médicos Sem Fronteiras (MSF). Gerenciei o departamento de engajamento comunitário, promoção da saúde e serviço social de um projeto hospitalar: uma equipe de 12 pessoas e quatro associações locais parceiras, cujas atividades alcançaram quase 10.000 pessoas em sete meses. Planejei e monitorei a estratégia com relatórios semanais a trimestrais, redigi uma proposta orçada de ampliação que foi aprovada e montei do zero uma pesquisa de satisfação de pacientes.',
        },
        {
          meta: 'MSF · Moçambique · 2025',
          role: 'Gerente de engajamento comunitário e promoção da saúde',
          text: 'Médicos Sem Fronteiras (MSF). Gerenciei uma equipe de 39 pessoas em três distritos, liderei a resposta de emergência para pessoas deslocadas internas e a transferência de 135 agentes comunitários de saúde para o Ministério da Saúde, com processos, ferramentas e materiais de formação documentados.',
        },
        {
          meta: 'Remoto · 2024–2025',
          role: 'Responsável de recrutamento',
          text: "Refugee Women's Centre, organização de base que apoia mulheres deslocadas na França. Conduzi todo o ciclo de recrutamento e onboarding de 20 a 50 voluntários à distância, em diferentes fusos horários.",
        },
        {
          meta: 'França · 2023',
          role: 'Trabalhadora humanitária',
          text: "Refugee Women's Centre, em Calais e Grande-Synthe. Coordenação de abrigos, acompanhamento de casos de proteção com uma base de dados no KoboToolbox e distribuições.",
        },
        {
          meta: 'MPDL · Colômbia · 2023–2024',
          role: 'Project Administration Support Officer (apoio à gestão administrativa do projeto)',
          text: 'Movimiento por la Paz (MPDL). Um projeto de autonomia econômica das mulheres em Tumaco, financiado pela AECID: acompanhamento das organizações comunitárias, administração e logística, e apoio aos relatórios para o financiador.',
        },
        {
          meta: 'Providens · Brasil · 2024',
          role: 'Gerente assistente de projeto',
          text: 'Um programa social municipal em Belo Horizonte: acompanhamento de atividades e orçamento, relatórios de progresso e desenho de atividades.',
        },
        {
          meta: 'TETO · Brasil · 2022–2023',
          role: 'Coordenadora de engajamento comunitário',
          text: 'TETO Brasil, ONG que atua em assentamentos informais. Coordenei diagnósticos participativos em Belo Horizonte: coleta de dados, mobilização de voluntários e relatórios.',
        },
        {
          meta: 'Espanha · 2017–2022',
          role: 'Gerente de projeto e projetos sociais',
          text: 'Gerente de projeto na Fundació Pere Tarrés (2021–2022): um projeto social financiado pela prefeitura, com gestão de equipe, onboarding, compras, notas fiscais e documentação para auditoria. Antes, a Cruz Vermelha Espanhola e a prefeitura de Cerdanyola, na região de Barcelona.',
        },
      ],
    },
    tools: {
      label: 'Ferramentas e idiomas',
      toolsTitle: 'Ferramentas',
      toolsText:
        'Excel, Power BI, sistemas ERP (compras e notas fiscais), SharePoint, Asana, Trello, Notion, Airtable, Make, Google Workspace, Microsoft 365, KoboToolbox, HMIS, STATA, OpenStreetMap, Canva',
      langTitle: 'Idiomas',
      langText: 'Espanhol e catalão (nativos), português (C2), inglês (C1), francês (B2)',
    },
    about: {
      label: 'Sobre',
      title: 'Oi, eu sou a Sònia.',
      photoAlt: 'Ilustração da Sònia no notebook com uma xícara de café, dizendo: Hi, I\'m Sònia. Welcome!',
      paragraphs: [
        'Passei mais de seis anos gerenciando programas e equipes com organizações internacionais, incluindo Médicos Sem Fronteiras, no Brasil, na Colômbia, em Moçambique e em Burkina Faso. Foi ali que aprendi a ouvir primeiro, organizar informações complexas e explicá-las de forma simples.',
        'Hoje aplico isso à gestão de projetos e operações: planejamento, orçamento, relatórios, documentação de processos e onboarding. Moro em Belo Horizonte e trabalho de forma remota, como CLT, PJ ou por projeto.',
      ],
      notes: [
        'Graduação em Psicologia e mestrado em Intervenção e Pesquisa Psicossocial (UAB), pós-graduação em Projetos de Cooperação Internacional (UOC) e Google Project Management Certificate.',
        'Idiomas: inglês, português, espanhol, catalão e francês.',
      ],
    },
    contact: {
      label: 'Contato',
      title: 'Vamos trabalhar juntos',
      text: 'Está contratando ou precisa de ajuda com um projeto? Me conte do que você precisa e eu respondo em até dois dias úteis.',
      reason: 'Estou escrevendo porque',
      reasons: ['Estou contratando para uma vaga', 'Preciso de apoio em um projeto', 'Outro assunto'],
      linkedin: 'LinkedIn',
      formTitle: 'Formulário de contato',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      submit: 'Enviar mensagem',
      sending: 'Enviando…',
      success: 'Obrigada, sua mensagem foi enviada. Respondo em até dois dias úteis.',
      error: 'Não foi possível enviar a mensagem. Tente de novo mais tarde ou me escreva no LinkedIn.',
      invalid: 'Preencha todos os campos e confira o seu e-mail.',
      privacy: 'As mensagens são enviadas pelo Web3Forms. Uso seus dados apenas para responder.',
      subject: 'Nova mensagem de soniarecuerda.github.io',
    },
    footer: {
      copy: '© 2026 Sònia Recuerda',
      credits: 'Site desenhado por Sònia Recuerda · Ilustrações de Letícia Naves',
      top: 'Voltar ao topo',
    },
  },
};

// ---------- editorial layout (December 2026) ----------
// Extra text used by the editorial design: short role cards, filters and sidebars.

// Work page: projects that are ready but switched off until Sònia says so.
export const WORK_SHOW = { automation: false, sempreViva: false };

// Order of the roles in the experience list. The first five are shown, the rest open with "Show more".
export const EXP_ORDER = [0, 1, 2, 4, 5, 3, 6, 7];
export const EXP_VISIBLE = 5;

export const editorial = {
  en: {
    getInTouch: 'Get in touch',
    home: 'Home',
    hero: {
      open: 'Open to full-time and contractor roles, and to project-based support.',
      foot: ['Project & Operations Manager', 'Remote from Brazil · UTC-3', 'EN · PT · ES · FR'],
      illustrationAlt: "Illustration of Sònia at her laptop saying: Hi, I'm Sònia. Welcome!",
    },
    exp: {
      filters: [['all', 'All'], ['hum', 'Humanitarian'], ['social', 'Social projects']],
      filterLabel: 'Filter roles',
      more: (n, where) => `Show ${n} more roles (${where}) ↓`,
      less: 'Show fewer roles ↑',
      items: [
        { org: 'Médecins Sans Frontières', where: 'Burkina Faso', years: '2026', kind: 'hum', short: 'Ran the community engagement, health promotion and social work department of a hospital project, with a team of 12 and four local partner associations. Wrote a budgeted scale-up proposal that was approved.', facts: ['Team of 12', 'Nearly 10,000 people reached in seven months', 'Patient satisfaction survey'] },
        { org: 'Médecins Sans Frontières', where: 'Mozambique', years: '2025', kind: 'hum', short: 'Managed a team across three districts, led the emergency response for internally displaced people and the handover of community health workers to the Ministry of Health.', facts: ['Team of 39', '135 health workers handed over', 'Processes documented'] },
        { org: "Refugee Women's Centre", where: 'Remote', years: '2024–2025', kind: 'hum', short: 'Ran the full recruitment and onboarding cycle for volunteers of a grassroots organisation in France, remotely and across time zones.', facts: ['20–50 volunteers', 'Recruitment and onboarding'] },
        { org: "Refugee Women's Centre", where: 'France', years: '2023', kind: 'hum', short: 'In Calais and Grande-Synthe: shelter coordination, protection case follow-up with a KoboToolbox case database, and distributions.' },
        { org: 'Movimiento por la Paz (MPDL)', where: 'Colombia', years: '2023–2024', kind: 'hum', short: "An AECID-funded women's economic autonomy project in Tumaco: follow-up with community organisations, administration and logistics, and support to donor reporting." },
        { org: 'Providens', where: 'Brazil', years: '2024', kind: 'social' },
        { org: 'TETO Brasil', where: 'Brazil', years: '2022–2023', kind: 'social', short: 'An NGO working in informal settlements. Coordinated participatory diagnostics in Belo Horizonte: data collection, volunteer mobilisation and reports.' },
        { org: 'Fundació Pere Tarrés and others', where: 'Spain', years: '2017–2022', kind: 'social' },
      ],
    },
    side: {
      openTitle: 'Open to',
      openText: 'Full-time and contractor roles in project and operations, and project-based support.',
      alsoIn: 'Also in',
      langTitle: 'Languages',
      langs: [['Spanish, Catalan', 'Native'], ['Portuguese', 'C2'], ['English', 'C1'], ['French', 'B2']],
      toolsTitle: 'Tools',
      tools: 'Excel, Power BI, ERP systems, SharePoint, Asana, Trello, Notion, Airtable, Make, Google Workspace, Microsoft 365, KoboToolbox, STATA',
    },
    help: 'Six things I do well, whether you need someone on the team or a hand with a single project.',
    contact: { carAlt: 'Illustration of Sònia driving a 4x4' },
    work: {
      filters: [['all', 'All'], ['real', 'Real projects'], ['practice', 'Practice projects']],
      letriciaMeta: ['Brazil', 'A brand I co-run', '2026'],
      letriciaFacts: ['Nuvemshop', 'DNS', 'Search Console'],
      autoMeta: ['Test data', '2026'],
      autoFacts: ['Airtable', 'Make', 'Gmail', 'Asana'],
      sempre: { meta: ['Fictional data', 'In progress'], title: 'Sempre-Viva Trail: planning a mountain race', text: 'Project plan, budget, risks and volunteer coordination for a fictional trail race. Coming soon.', soon: 'Coming soon' },
      skillsTitle: 'Skills in these projects',
      skills: ['E-commerce', 'Platform migration', 'Process design', 'Documentation'],
      skillsAll: ['Process design', 'Automation', 'Onboarding', 'E-commerce', 'Documentation'],
      expTitle: 'Looking for experience?',
      expText: 'Roles with MSF, MPDL and others are on the home page.',
      expLink: 'See experience',
    },
  },
  pt: {
    getInTouch: 'Entrar em contato',
    home: 'Início',
    hero: {
      open: 'Aberta a vagas CLT ou PJ e a apoio por projeto.',
      foot: ['Gestora de Projetos e Operações', 'Remota a partir do Brasil · UTC-3', 'EN · PT · ES · FR'],
      illustrationAlt: "Ilustração da Sònia no notebook, dizendo: Hi, I'm Sònia. Welcome!",
    },
    exp: {
      filters: [['all', 'Todas'], ['hum', 'Humanitário'], ['social', 'Projetos sociais']],
      filterLabel: 'Filtrar experiências',
      more: (n, where) => `Ver mais ${n} experiências (${where}) ↓`,
      less: 'Ver menos ↑',
      items: [
        { org: 'Médicos Sem Fronteiras', where: 'Burkina Faso', years: '2026', kind: 'hum', short: 'Gerenciei o departamento de engajamento comunitário, promoção da saúde e serviço social de um projeto hospitalar, com uma equipe de 12 pessoas e quatro associações locais parceiras. Redigi uma proposta orçada de ampliação que foi aprovada.', facts: ['Equipe de 12 pessoas', 'Quase 10.000 pessoas alcançadas em sete meses', 'Pesquisa de satisfação de pacientes'] },
        { org: 'Médicos Sem Fronteiras', where: 'Moçambique', years: '2025', kind: 'hum', short: 'Gerenciei uma equipe em três distritos, liderei a resposta de emergência para pessoas deslocadas internas e a transferência dos agentes comunitários de saúde para o Ministério da Saúde.', facts: ['Equipe de 39 pessoas', '135 agentes de saúde transferidos', 'Processos documentados'] },
        { org: "Refugee Women's Centre", where: 'Remoto', years: '2024–2025', kind: 'hum', short: 'Conduzi todo o ciclo de recrutamento e onboarding de voluntários de uma organização de base na França, à distância e em diferentes fusos horários.', facts: ['20 a 50 voluntários', 'Recrutamento e onboarding'] },
        { org: "Refugee Women's Centre", where: 'França', years: '2023', kind: 'hum', short: 'Em Calais e Grande-Synthe: coordenação de abrigos, acompanhamento de casos de proteção com uma base de dados no KoboToolbox e distribuições.' },
        { org: 'Movimiento por la Paz (MPDL)', where: 'Colômbia', years: '2023–2024', kind: 'hum', short: 'Um projeto de autonomia econômica das mulheres em Tumaco, financiado pela AECID: acompanhamento das organizações comunitárias, administração e logística, e apoio aos relatórios para o financiador.' },
        { org: 'Providens', where: 'Brasil', years: '2024', kind: 'social' },
        { org: 'TETO Brasil', where: 'Brasil', years: '2022–2023', kind: 'social', short: 'ONG que atua em assentamentos informais. Coordenei diagnósticos participativos em Belo Horizonte: coleta de dados, mobilização de voluntários e relatórios.' },
        { org: 'Fundació Pere Tarrés e outros', where: 'Espanha', years: '2017–2022', kind: 'social' },
      ],
    },
    side: {
      openTitle: 'Aberta a',
      openText: 'Vagas CLT ou PJ em projetos e operações, e apoio por projeto.',
      alsoIn: 'Também em',
      langTitle: 'Idiomas',
      langs: [['Espanhol, catalão', 'Nativos'], ['Português', 'C2'], ['Inglês', 'C1'], ['Francês', 'B2']],
      toolsTitle: 'Ferramentas',
      tools: 'Excel, Power BI, sistemas ERP, SharePoint, Asana, Trello, Notion, Airtable, Make, Google Workspace, Microsoft 365, KoboToolbox, STATA',
    },
    help: 'Seis coisas que faço bem, seja como parte da equipe ou dando uma mão em um único projeto.',
    contact: { carAlt: 'Ilustração da Sònia dirigindo um 4x4' },
    work: {
      filters: [['all', 'Todos'], ['real', 'Projetos reais'], ['practice', 'Projetos de prática']],
      letriciaMeta: ['Brasil', 'Marca da qual faço parte', '2026'],
      letriciaFacts: ['Nuvemshop', 'DNS', 'Search Console'],
      autoMeta: ['Dados de teste', '2026'],
      autoFacts: ['Airtable', 'Make', 'Gmail', 'Asana'],
      sempre: { meta: ['Dados fictícios', 'Em andamento'], title: 'Sempre-Viva Trail: planejamento de uma corrida de montanha', text: 'Plano de projeto, orçamento, riscos e coordenação de voluntários para uma corrida de trail fictícia. Em breve.', soon: 'Em breve' },
      skillsTitle: 'Habilidades nestes projetos',
      skills: ['E-commerce', 'Migração de plataforma', 'Desenho de processos', 'Documentação'],
      skillsAll: ['Desenho de processos', 'Automação', 'Onboarding', 'E-commerce', 'Documentação'],
      expTitle: 'Procurando experiência?',
      expText: 'As experiências com MSF, MPDL e outras estão na página inicial.',
      expLink: 'Ver experiência',
    },
  },
};
