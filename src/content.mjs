// All page text, in English and Brazilian Portuguese.
// Edit here and run `node build.mjs` to regenerate index.html and pt/index.html.

export const LINKEDIN = 'https://www.linkedin.com/in/sonia-recuerda/';
export const LETRICIA = 'https://letricia.com.br';

// Web3Forms access key: public by design, it only forwards form messages to Sònia's inbox without showing her address.
export const WEB3FORMS_KEY = '7bbadd68-24bd-437d-a198-33f8a691511a';

// Images are hidden until Sònia sends them (photo and Letrícia store screenshot).
export const SHOW_IMAGES = { letricia: false, photo: false };

// false = search engines are asked not to index the site (noindex). Set to true when Sònia wants it public on Google.
export const INDEXABLE = false;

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
      lead: 'Six years managing projects and teams with international organizations taught me how to keep work moving.',
      body: 'I work remotely from Brazil, per project or part-time, in English, Portuguese, Spanish and French.',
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
        'From community programmes in Mozambique and Burkina Faso to remote recruitment for a team in France. Click a highlighted country to read the case.',
      countries: {
        burkina: {
          name: 'Burkina Faso',
          years: '2026',
          role: 'Health promotion, community engagement and social work manager',
          text: 'International medical humanitarian organization. A team of 12 and four local partner associations.',
        },
        mozambique: {
          name: 'Mozambique',
          years: '2025',
          role: 'Exit strategy and handover',
          text: 'International medical humanitarian organization. A team of 39 in three districts and the handover of 135 community health workers to the Ministry of Health.',
        },
        france: {
          name: 'France',
          years: '2023–2025',
          role: 'Humanitarian worker, then remote recruitment officer',
          text: 'Grassroots organization supporting displaced women in Calais. Field work in 2023; remote recruitment and onboarding of 20–50 volunteers in 2024–2025.',
        },
        colombia: {
          name: 'Colombia',
          years: '2023–2024',
          role: 'Assistant project and administration manager',
          text: "International development NGO. A women's economic autonomy project in Tumaco.",
        },
        brazil: {
          name: 'Brazil',
          years: '2022–today',
          role: 'Community engagement, social projects and a brand I co-run',
          text: 'Participatory diagnostics in informal settlements in Belo Horizonte, social projects and Letrícia, a handmade ceramics brand.',
        },
        spain: {
          name: 'Spain',
          years: '2017–2021',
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
      items: [
        {
          title: 'Planning and coordination',
          text: 'Work plans, timelines and follow-up, so everyone knows what comes next and who is doing it.',
        },
        {
          title: 'Reporting and indicators',
          text: 'Weekly, monthly and donor reports, indicators and simple dashboards that show what is working and what is not.',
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
        {
          title: 'Teams and partners',
          text: 'Meetings, follow-up and communication with partner organizations and teams, in four languages.',
        },
      ],
    },
    work: {
      label: 'Selected work',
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
      },
    },
    experience: {
      caseLabel: 'Read the case',
      label: 'Experience',
      title: 'Where I have worked',
      items: [
        {
          meta: 'Burkina Faso · 2026',
          caseLink: { href: 'cases/burkina-faso/' },
          role: 'Health promotion, community engagement and social work manager',
          text: 'International medical humanitarian organization. Led a team of 12 and a department working with four local partner associations, whose activities reached nearly 10,000 people in seven months. Ran a patient satisfaction survey and wrote the handover and annual planning documents.',
        },
        {
          meta: 'Mozambique · 2025',
          caseLink: { href: 'cases/mozambique/' },
          role: 'Exit strategy and handover',
          text: 'International medical humanitarian organization. Managed a team of 39 people in three districts, led the emergency response for internally displaced people and the handover of 135 community health workers to the Ministry of Health.',
        },
        {
          meta: 'Remote · 2024–2025',
          caseLink: { href: 'cases/france/' },
          role: 'Recruitment officer',
          text: 'Grassroots organization supporting displaced women in France. Recruited and onboarded 20–50 volunteers remotely, across time zones.',
        },
        {
          meta: 'France · 2023',
          caseLink: { href: 'cases/france/' },
          role: 'Humanitarian worker',
          text: 'The same organization, in Calais and Grande-Synthe. Access to shelter, follow-up of protection cases and distributions.',
        },
        {
          meta: 'Colombia · 2023–2024',
          caseLink: { href: 'cases/colombia/' },
          role: 'Assistant project and administration manager',
          text: "International development NGO. Project and administrative management of a women's economic autonomy project in Tumaco.",
        },
        {
          meta: 'Brazil · 2022–2023',
          caseLink: { href: 'cases/brazil/' },
          role: 'Community engagement coordinator',
          text: 'NGO working in informal settlements. Participatory diagnostics with communities in Belo Horizonte.',
        },
        {
          meta: 'Spain · 2017–2021',
          caseLink: { href: 'cases/spain/' },
          role: 'Social projects',
          text: 'Project director at Fundació Pere Tarrés, social projects coordinator at the Spanish Red Cross and community worker at a city council, in the Barcelona area.',
        },
      ],
    },
    tools: {
      label: 'Tools & languages',
      toolsTitle: 'Tools',
      toolsText:
        'Asana, Trello, Notion, Airtable, Make, Power BI, Excel, Google Workspace, Office 365, KoboToolbox, HMIS, STATA, OpenStreetMap, Canva',
      langTitle: 'Languages',
      langText: 'Spanish and Catalan (native), Portuguese (C2), English (C1), French (B2)',
    },
    about: {
      label: 'About',
      title: "Hi, I'm Sònia.",
      photoAlt: 'Portrait of Sònia Recuerda',
      paragraphs: [
        "I spent over six years managing community and communication projects with international organizations in Brazil, Colombia, Mozambique and Burkina Faso. That's where I learned to listen first, organize complex information and explain it simply.",
        "Today I bring that to project and operations work: planning, reporting, process documentation and onboarding. I'm based in Belo Horizonte, Brazil, and work remotely, per project or part-time.",
      ],
      notes: [
        "Psychology degree and a master's in psychosocial intervention and research (UAB). Google Project Management Certificate.",
        'Languages: English, Portuguese, Spanish, Catalan and French.',
      ],
    },
    contact: {
      label: 'Contact',
      title: "Let's work together",
      text: "Tell me what your team needs and I'll get back to you within two working days.",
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
      lead: 'Seis anos gerenciando projetos e equipes com organizações internacionais me ensinaram a manter o trabalho andando.',
      body: 'Trabalho de forma remota a partir do Brasil, por projeto ou meio período, em inglês, português, espanhol e francês.',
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
        'De programas comunitários em Moçambique e Burkina Faso ao recrutamento remoto para uma equipe na França. Clique em um país destacado para ler o caso.',
      countries: {
        burkina: {
          name: 'Burkina Faso',
          years: '2026',
          role: 'Gerente de promoção da saúde, engajamento comunitário e serviço social',
          text: 'Organização humanitária médica internacional. Uma equipe de 12 pessoas e quatro associações locais parceiras.',
        },
        mozambique: {
          name: 'Moçambique',
          years: '2025',
          role: 'Estratégia de saída e transição',
          text: 'Organização humanitária médica internacional. Uma equipe de 39 pessoas em três distritos e a transferência de 135 agentes comunitários de saúde para o Ministério da Saúde.',
        },
        france: {
          name: 'França',
          years: '2023–2025',
          role: 'Trabalhadora humanitária e, depois, responsável de recrutamento remota',
          text: 'Organização de base que apoia mulheres deslocadas em Calais. Trabalho de campo em 2023; recrutamento e onboarding remotos de 20 a 50 voluntários em 2024–2025.',
        },
        colombia: {
          name: 'Colômbia',
          years: '2023–2024',
          role: 'Gerente assistente de projeto e administração',
          text: 'ONG internacional de desenvolvimento. Um projeto de autonomia econômica das mulheres em Tumaco.',
        },
        brazil: {
          name: 'Brasil',
          years: '2022–hoje',
          role: 'Engajamento comunitário, projetos sociais e uma marca da qual faço parte',
          text: 'Diagnósticos participativos em assentamentos informais de Belo Horizonte, projetos sociais e a Letrícia, uma marca de cerâmica feita à mão.',
        },
        spain: {
          name: 'Espanha',
          years: '2017–2021',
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
      items: [
        {
          title: 'Planejamento e coordenação',
          text: 'Planos de trabalho, cronogramas e acompanhamento, para que todos saibam o que vem a seguir e quem está fazendo o quê.',
        },
        {
          title: 'Relatórios e indicadores',
          text: 'Relatórios semanais, mensais e para financiadores, indicadores e painéis simples que mostram o que funciona e o que não funciona.',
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
        {
          title: 'Equipes e parceiros',
          text: 'Reuniões, acompanhamento e comunicação com organizações parceiras e equipes, em quatro idiomas.',
        },
      ],
    },
    work: {
      label: 'Trabalho',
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
      },
    },
    experience: {
      caseLabel: 'Ler o caso (em inglês)',
      label: 'Experiência',
      title: 'Onde já trabalhei',
      items: [
        {
          meta: 'Burkina Faso · 2026',
          caseLink: { href: 'cases/burkina-faso/' },
          role: 'Gerente de promoção da saúde, engajamento comunitário e serviço social',
          text: 'Organização humanitária médica internacional. Liderei uma equipe de 12 pessoas e um departamento que trabalhava com quatro associações locais parceiras, cujas atividades alcançaram quase 10.000 pessoas em sete meses. Conduzi uma pesquisa de satisfação de pacientes e redigi os documentos de passagem de função e de planejamento anual.',
        },
        {
          meta: 'Moçambique · 2025',
          caseLink: { href: 'cases/mozambique/' },
          role: 'Estratégia de saída e transição',
          text: 'Organização humanitária médica internacional. Gerenciei uma equipe de 39 pessoas em três distritos, liderei a resposta de emergência para pessoas deslocadas internas e a transferência de 135 agentes comunitários de saúde para o Ministério da Saúde.',
        },
        {
          meta: 'Remoto · 2024–2025',
          caseLink: { href: 'cases/france/' },
          role: 'Responsável de recrutamento',
          text: 'Organização de base que apoia mulheres deslocadas na França. Recrutei e integrei de 20 a 50 voluntários à distância, em diferentes fusos horários.',
        },
        {
          meta: 'França · 2023',
          caseLink: { href: 'cases/france/' },
          role: 'Trabalhadora humanitária',
          text: 'A mesma organização, em Calais e Grande-Synthe. Acesso a abrigos, acompanhamento de casos de proteção e distribuições.',
        },
        {
          meta: 'Colômbia · 2023–2024',
          caseLink: { href: 'cases/colombia/' },
          role: 'Gerente assistente de projeto e administração',
          text: 'ONG internacional de desenvolvimento. Gestão de projeto e administração de um projeto de autonomia econômica das mulheres em Tumaco.',
        },
        {
          meta: 'Brasil · 2022–2023',
          caseLink: { href: 'cases/brazil/' },
          role: 'Coordenadora de engajamento comunitário',
          text: 'ONG que atua em assentamentos informais. Diagnósticos participativos com comunidades em Belo Horizonte.',
        },
        {
          meta: 'Espanha · 2017–2021',
          caseLink: { href: 'cases/spain/' },
          role: 'Projetos sociais',
          text: 'Diretora de projeto na Fundació Pere Tarrés, coordenadora de projetos sociais na Cruz Vermelha Espanhola e educadora social em uma prefeitura, na região de Barcelona.',
        },
      ],
    },
    tools: {
      label: 'Ferramentas e idiomas',
      toolsTitle: 'Ferramentas',
      toolsText:
        'Asana, Trello, Notion, Airtable, Make, Power BI, Excel, Google Workspace, Office 365, KoboToolbox, HMIS, STATA, OpenStreetMap, Canva',
      langTitle: 'Idiomas',
      langText: 'Espanhol e catalão (nativos), português (C2), inglês (C1), francês (B2)',
    },
    about: {
      label: 'Sobre',
      title: 'Oi, eu sou a Sònia.',
      photoAlt: 'Retrato de Sònia Recuerda',
      paragraphs: [
        'Passei mais de seis anos gerenciando projetos comunitários e de comunicação com organizações internacionais no Brasil, na Colômbia, em Moçambique e em Burkina Faso. Foi ali que aprendi a ouvir primeiro, organizar informações complexas e explicá-las de forma simples.',
        'Hoje aplico isso à gestão de projetos e operações: planejamento, relatórios, documentação de processos e onboarding. Moro em Belo Horizonte e trabalho de forma remota, por projeto ou meio período.',
      ],
      notes: [
        'Graduação em Psicologia e mestrado em Intervenção e Pesquisa Psicossocial (UAB). Google Project Management Certificate.',
        'Idiomas: inglês, português, espanhol, catalão e francês.',
      ],
    },
    contact: {
      label: 'Contato',
      title: 'Vamos trabalhar juntos',
      text: 'Me conte do que a sua equipe precisa e eu respondo em até dois dias úteis.',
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
      top: 'Voltar ao topo',
    },
  },
};
