/**
 * Dados dos projetos.
 *
 * - accent: cor de destaque do projeto (usada no brilho, chips e mockup)
 * - categories: usadas nos filtros (web | mobile | system | data)
 * - media.kind: 'browser' (prints em janela de navegador; media.images vira
 *   galeria no modal), 'phone' (demo animada do PetZone) ou 'terminal' (demo do CPLP)
 * - platforms: plataformas mostradas como selos (web | pwa | android | ios | desktop)
 * - statusTone: 'live' (bolinha verde) ou 'academic' (bolinha amarela)
 * - Textos traduzíveis ficam em { pt, en }
 */
export const projects = [
  {
    id: 'gerenciadin',
    statusTone: 'live',
    title: 'GerenciaDin',
    accent: '#10b981',
    categories: ['web', 'mobile', 'system'],
    status: { pt: 'Online', en: 'Live' },
    type: { pt: 'Produto SaaS · App de finanças (PWA)', en: 'SaaS product · Finance app (PWA)' },
    platforms: ['web', 'pwa'],
    tagline: {
      pt: 'Seu dinheiro, com clareza: saiba se cabe antes de comprar.',
      en: 'Your money, with clarity: know if it fits before you buy.',
    },
    description: {
      pt: 'App de finanças pessoais que mostra para onde vai cada real, sem precisar conectar o banco: você lança ou importa o extrato e o app organiza. Tem o Din, um assistente com IA que responde "cabe ou não cabe" com os seus números, e é vendido em planos Grátis e Pro.',
      en: 'A personal finance app that shows where every real goes, without connecting to your bank: you add entries or import a statement and the app organizes it. It includes Din, an AI assistant that answers "can I afford it?" with your own numbers, and is sold in Free and Pro plans.',
    },
    features: {
      pt: [
        'Din, assistente com IA que responde com os seus números e lembra do que você planejou',
        'Saldo do mês em uma tela, com um toque para esconder os valores',
        'Cartões com limite, fatura, parcelas futuras e o melhor dia para comprar',
        'Agenda de contas com avisos de vencimento e saldo previsto',
        'Relatórios por categoria e comparativo anual, com exportação em PDF e Excel',
        'Metas e cofrinhos com rendimento pelo CDI',
        'Importação de extrato bancário',
        'Funciona sem internet e pode ser instalado no celular (PWA)',
      ],
      en: [
        'Din, an AI assistant that answers with your numbers and remembers your plans',
        'Monthly balance on one screen, with one tap to hide amounts',
        'Credit cards with limit, statement, future installments and the best day to buy',
        'Bill calendar with due-date alerts and projected balance',
        'Reports by category with yearly comparison, exported to PDF and Excel',
        'Goals and savings jars earning CDI interest',
        'Bank statement import',
        'Works offline and can be installed on the phone (PWA)',
      ],
    },
    highlights: {
      pt: [
        'Privacidade: regras no próprio banco isolam os dados de cada conta, e o Din recebe só totais',
        'Verificação em duas etapas e aviso de acesso por aparelho novo',
        'Backup diário criptografado e exportação de todos os dados em planilha',
        'Assinaturas com plano Grátis, Pro mensal e anual, e 30 dias de teste',
      ],
      en: [
        'Privacy: database rules isolate each account’s data, and Din only receives totals',
        'Two-factor authentication and new-device sign-in alerts',
        'Daily encrypted backup and full data export to spreadsheet',
        'Subscriptions with Free, monthly and yearly Pro plans, plus a 30-day trial',
      ],
    },
    role: {
      pt: 'Produto próprio: idealizei, desenhei e desenvolvi tudo, do banco de dados ao assistente com IA.',
      en: 'My own product: I conceived, designed and built everything, from the database to the AI assistant.',
    },
    tech: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'PWA'],
    links: { live: 'https://www.gerenciadin.com.br/' },
    privateProject: true,
    media: {
      kind: 'browser',
      url: 'gerenciadin.com.br',
      images: ['/projects/gerenciadin.webp'],
    },
  },

  {
    id: 'zunno',
    statusTone: 'live',
    title: 'Zunno',
    accent: '#14b8a6',
    categories: ['web', 'mobile', 'system'],
    status: { pt: 'Em produção', en: 'In production' },
    type: { pt: 'Produto SaaS · App para bares e restaurantes', en: 'SaaS product · App for bars and restaurants' },
    platforms: ['web', 'pwa', 'android', 'ios'],
    tagline: {
      pt: 'Do improviso ao padrão: a rotina do bar fora do papel e do WhatsApp.',
      en: 'From improvisation to standard: bar routines out of paper and WhatsApp.',
    },
    description: {
      pt: 'App de rotina para bares e restaurantes que tira checklists, escala de freelas, contagem de estoque e passagem de turno do papel e dos grupos de WhatsApp. Nasceu no bar da minha família, em Marília (SP), onde é usado todos os dias, e hoje é vendido com planos por módulo.',
      en: 'A routine app for bars and restaurants that moves checklists, freelancer schedules, stock counts and shift handovers out of paper and WhatsApp groups. It was born in my family’s bar in Marília (Brazil), where it is used every day, and is now sold with per-module plans.',
    },
    features: {
      pt: [
        'Checklists por setor e turno, com foto e percentual de cumprimento',
        'Anotações de turno: equipe, clientes, fornecedores e manutenção num lugar só',
        'Free Lance: escala da semana, presença, consumo e Pix calculado',
        'Compras: contagem por local, estoque máximo e lista pronta',
        'Reservas, música ao vivo, equipe e bonificação',
        'Agenda pessoal com tarefas do dia, quadros e notas',
        'Recrutamento integrado ao Contrata Match',
        'Relatórios do mês comparados com o anterior, em PDF',
      ],
      en: [
        'Checklists by sector and shift, with photos and completion rate',
        'Shift notes: staff, customers, suppliers and maintenance in one place',
        'Freelancers: weekly schedule, attendance, consumption and calculated Pix payment',
        'Purchasing: stock count by location, max stock and a ready shopping list',
        'Reservations, live music, staff and bonuses',
        'Personal planner with daily tasks, boards and notes',
        'Recruitment integrated with Contrata Match',
        'Monthly reports compared with the previous month, exported to PDF',
      ],
    },
    highlights: {
      pt: [
        'Modular: base com checklist, anotações e relatórios, e cada módulo ligado conforme a necessidade',
        'Multiunidade, com controle de acesso por papel',
        'Disponível na web e como app para Android e iOS',
        'Testado todos os dias por garçons, gerentes, cozinheiros e caixas',
      ],
      en: [
        'Modular: a base with checklist, notes and reports, plus modules turned on as needed',
        'Multi-unit, with role-based access control',
        'Available on the web and as an app for Android and iOS',
        'Tested every day by waiters, managers, cooks and cashiers',
      ],
    },
    role: {
      pt: 'Criadora do Zunno: produto, design e desenvolvimento, além da implantação com os clientes.',
      en: 'Creator of Zunno: product, design and development, plus onboarding with customers.',
    },
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'PWA'],
    links: { live: 'https://www.zunno.app.br/' },
    privateProject: true,
    media: {
      kind: 'browser',
      url: 'zunno.app.br',
      images: ['/projects/zunno.webp', '/projects/zunno-modulos.jpg', '/projects/zunno-relatorios.jpg'],
    },
  },

  {
    id: 'petzone',
    statusTone: 'academic',
    title: 'PetZone',
    accent: '#ad8bc9',
    categories: ['mobile', 'web', 'system'],
    year: '2026',
    status: { pt: 'Projeto acadêmico', en: 'Academic project' },
    type: { pt: 'App mobile e web (em equipe)', en: 'Mobile & web app (team)' },
    platforms: ['web', 'android'],
    tagline: {
      pt: 'Agendamento de banho, tosa, consulta e vacina na palma da mão.',
      en: 'Book baths, grooming, vet visits and vaccines from your phone.',
    },
    description: {
      pt: 'Aplicativo de agendamento para pet shop. O cliente cadastra seus pets e agenda serviços pelo celular, e o balcão acompanha a agenda do dia e atualiza o andamento de cada atendimento. Funciona no navegador e como app Android.',
      en: 'A booking app for pet shops. Customers register their pets and book services from their phone, while the front desk follows the day’s schedule and updates each appointment. It runs in the browser and as an Android app.',
    },
    features: {
      pt: [
        'Agendamento em 5 passos: pet, serviços, dia e horário, busca e entrega, confirmação',
        'Vários serviços no mesmo horário',
        'Horários ocupados bloqueados em tempo real, com aviso se outro cliente pegar o horário',
        'Cadastro de pets com foto da câmera ou da galeria',
        'Histórico de agendamentos com cancelamento',
        'Endereço preenchido automaticamente pelo CEP (ViaCEP)',
        'Painel do balcão: agenda por dia, filtros e troca de status',
        'Cadastro de clientes no balcão com senha provisória',
      ],
      en: [
        '5-step booking: pet, services, date and time, pickup and delivery, confirmation',
        'Multiple services in the same time slot',
        'Taken slots blocked in real time, with a warning if someone else books first',
        'Pet profiles with photos from the camera or gallery',
        'Booking history with cancellation',
        'Address auto-filled from the postal code (ViaCEP)',
        'Front-desk panel: daily schedule, filters and status changes',
        'Front-desk customer sign-up with a temporary password',
      ],
    },
    highlights: {
      pt: [
        'Arquitetura em camadas: o app só conversa com a API, que valida dados e permissões por perfil',
        'Login com JWT, CPF validado e máscaras de CPF, telefone e CEP',
        'Relação N:N para vários serviços por agendamento',
        'Fotos reduzidas no próprio celular antes do envio',
        'Acessibilidade: contraste AA (WCAG), teclado, leitores de tela e toque de 44 px',
      ],
      en: [
        'Layered architecture: the app only talks to the API, which validates data and per-role permissions',
        'JWT login, validated CPF and input masks for CPF, phone and postal code',
        'N:N relationship for multiple services per booking',
        'Photos resized on the device before upload',
        'Accessibility: AA contrast (WCAG), keyboard, screen readers and 44 px touch targets',
      ],
    },
    role: {
      pt: 'Projeto em equipe na faculdade. Participei de praticamente tudo: app, API e banco. Só a logo e as cores não foram minhas.',
      en: 'A college team project. I worked on almost everything: app, API and database. Only the logo and colors were not mine.',
    },
    tech: [
      'Angular',
      'Ionic',
      'Capacitor',
      'TypeScript',
      'SCSS',
      'Node.js',
      'Express',
      'JWT',
      'Supabase',
      'PostgreSQL',
    ],
    links: { code: 'https://github.com/Toccini/PetZone' },
    localOnly: true,
    media: { kind: 'phone' },
  },

  {
    id: 'grupo-amorim',
    statusTone: 'live',
    title: 'Grupo Amorim',
    accent: '#d4a95e',
    categories: ['web', 'system'],
    status: { pt: 'Online', en: 'Live' },
    type: { pt: 'Plataforma multi-unidade (monorepo)', en: 'Multi-unit platform (monorepo)' },
    platforms: ['web'],
    tagline: {
      pt: 'Quatro restaurantes, quatro identidades, um só sistema.',
      en: 'Four restaurants, four identities, one system.',
    },
    description: {
      pt: 'Plataforma multi-unidade para uma rede de restaurantes, feita como monorepo. Reúne os sites do Bar do Amorim (Marília e Garça), Seu Batista e Seu Grego, cada um com identidade visual própria, cardápio dinâmico e painel administrativo.',
      en: 'A multi-unit platform for a restaurant chain, built as a monorepo. It brings together the websites of Bar do Amorim (Marília and Garça), Seu Batista and Seu Grego, each with its own visual identity, dynamic menu and admin dashboard.',
    },
    features: {
      pt: [
        'Site próprio para cada unidade, com identidade visual única',
        'Cardápio dinâmico por categoria',
        'Painel para o cliente gerenciar produtos, categorias, fotos e preços em tempo real',
        'Atalhos para WhatsApp, iFood, avaliação e "Trabalhe conosco"',
      ],
      en: [
        'A dedicated website for each unit, with its own visual identity',
        'Dynamic menu by category',
        'Dashboard for the client to manage products, categories, photos and prices in real time',
        'Shortcuts to WhatsApp, iFood, reviews and "Work with us"',
      ],
    },
    highlights: {
      pt: [
        'Monorepo com pnpm: código e componentes compartilhados entre os sites',
        'Banco de dados único (Supabase/PostgreSQL) para todas as unidades',
        'Animações com Framer Motion e deploy na Vercel',
      ],
      en: [
        'pnpm monorepo: shared code and components across websites',
        'Single database (Supabase/PostgreSQL) for every unit',
        'Framer Motion animations and Vercel deployment',
      ],
    },
    role: {
      pt: 'Projeto individual: fiz tudo, da arquitetura do monorepo ao design, aos sites e ao painel.',
      en: 'Solo project: I did everything, from the monorepo architecture to the design, websites and dashboard.',
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Framer Motion', 'pnpm', 'Vercel'],
    links: {
      units: [
        { name: 'Bar do Amorim · Marília', url: 'https://bardoamorim.com.br/' },
        { name: 'Bar do Amorim · Garça', url: 'https://garca.bardoamorim.com.br' },
        // TODO: colocar a URL real do Seu Batista quando estiver no ar
        { name: 'Seu Batista', url: null },
        { name: 'Seu Grego', url: null },
      ],
    },
    privateProject: true,
    media: {
      kind: 'browser',
      url: 'bardoamorim.com.br',
      images: ['/projects/bardoamorim-marilia.webp', '/projects/bardoamorim-garca.jpg'],
    },
  },

  {
    id: 'contrata-match',
    statusTone: 'live',
    title: 'Contrata Match',
    accent: '#f97316',
    categories: ['web', 'system'],
    status: { pt: 'Online', en: 'Live' },
    type: { pt: 'Plataforma de recrutamento', en: 'Recruitment platform' },
    platforms: ['web'],
    tagline: {
      pt: 'O match perfeito entre talentos e restaurantes da região.',
      en: 'The perfect match between local talent and restaurants.',
    },
    description: {
      pt: 'Plataforma de recrutamento para o ramo gastronômico e comercial. Une uma área pública para candidatos se inscreverem nas vagas e um painel administrativo completo para as empresas.',
      en: 'A recruitment platform for the food-service and retail industry. It combines a public area where candidates apply for jobs with a full admin dashboard for companies.',
    },
    features: {
      pt: [
        'Área pública com vagas abertas e cadastro de candidatos',
        'Foco regional: Marília e Garça',
        'Painel da empresa com gestão de vagas',
        'Triagem de currículos',
        'Acompanhamento das candidaturas em tempo real',
      ],
      en: [
        'Public area with open positions and candidate sign-up',
        'Regional focus: Marília and Garça',
        'Company dashboard for job management',
        'Résumé screening',
        'Real-time application tracking',
      ],
    },
    highlights: {
      pt: [
        'UX/UI pensado para dois públicos: candidato e empresa',
        'Identidade visual própria, com tipografia serifada e paleta verde e laranja',
        'Integrado ao Zunno como o módulo de recrutamento',
      ],
      en: [
        'UX/UI designed for two audiences: candidates and companies',
        'Custom visual identity with serif typography and a green and orange palette',
        'Integrated into Zunno as its recruitment module',
      ],
    },
    role: {
      pt: 'Projeto individual: fiz tudo, do design da interface ao painel das empresas.',
      en: 'Solo project: I did everything, from the interface design to the company dashboard.',
    },
    tech: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'UX/UI Design'],
    links: {
      live: 'https://contratamatch.com.br/',
      code: 'https://github.com/Bia-06/contrata-match',
    },
    media: {
      kind: 'browser',
      url: 'contratamatch.com.br',
      images: ['/projects/contrata-match.webp', '/projects/contrata-match-vagas.jpg'],
    },
  },

  {
    id: 'mypersonal-library',
    statusTone: 'academic',
    title: 'MyPersonal Library',
    accent: '#3b82f6',
    categories: ['web'],
    status: { pt: 'Projeto acadêmico', en: 'Academic project' },
    type: { pt: 'Aplicação web acadêmica', en: 'Academic web app' },
    platforms: ['web'],
    tagline: {
      pt: 'Seus livros, empréstimos e devoluções sob controle.',
      en: 'Your books, loans and returns under control.',
    },
    description: {
      pt: 'Projeto acadêmico: uma biblioteca pessoal na web. Você cataloga seus livros, registra para quem emprestou e quando deve receber de volta, e mantém os contatos organizados em um só lugar.',
      en: 'An academic project: a personal library on the web. You catalog your books, record who borrowed them and when they are due back, and keep your contacts organized in one place.',
    },
    features: {
      pt: [
        'Cadastro de livros com busca por título, autor, gênero ou ISBN',
        'Indicadores de total, disponíveis e emprestados',
        'Empréstimos com data de devolução: para quem você emprestou e quando volta',
        'Agenda de contatos para quem pegou emprestado',
        'Conta própria com login e cadastro, e modo escuro',
      ],
      en: [
        'Book catalog with search by title, author, genre or ISBN',
        'Totals for all, available and lent books',
        'Loans with due dates: who borrowed each book and when it comes back',
        'Contacts for the people who borrowed books',
        'Personal account with sign-in and sign-up, and dark mode',
      ],
    },
    highlights: {
      pt: [
        'TypeScript de ponta a ponta',
        'Componentes acessíveis com Radix UI',
      ],
      en: ['End-to-end TypeScript', 'Accessible components with Radix UI'],
    },
    role: {
      pt: 'Projeto acadêmico: desenvolvi a aplicação, da interface às regras de empréstimo.',
      en: 'Academic project: I built the application, from the interface to the loan rules.',
    },
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Radix UI'],
    links: {
      live: 'https://mypersonal-library.vercel.app/',
      code: 'https://github.com/Bia-06/my-library-fixed',
    },
    media: {
      kind: 'browser',
      url: 'mypersonal-library.vercel.app',
      images: ['/projects/mypersonal-library.webp', '/projects/mypersonal-library.png'],
    },
  },

  {
    id: 'cplp',
    statusTone: 'academic',
    title: 'CPLP',
    subtitle: { pt: 'Comparador de Preços', en: 'Price Comparator' },
    accent: '#ef4444',
    categories: ['data'],
    status: { pt: 'Projeto acadêmico', en: 'Academic project' },
    type: { pt: 'App desktop · Web scraping', en: 'Desktop app · Web scraping' },
    platforms: ['desktop'],
    tagline: {
      pt: 'Compara os preços da concorrência sem abrir cardápio por cardápio.',
      en: 'Compares competitors’ prices without opening menu after menu.',
    },
    description: {
      pt: 'Comparador de preços de lanchonetes e pizzarias. Coleta os cardápios de restaurantes concorrentes da região e gera relatórios para ajudar um restaurante a ajustar preços e promoções.',
      en: 'A price comparator for snack bars and pizzerias. It collects the menus of competing local restaurants and generates reports to help a restaurant adjust prices and promotions.',
    },
    features: {
      pt: [
        'Coleta automática dos cardápios de restaurantes concorrentes',
        'Organização dos preços do mais caro ao mais barato',
        'Exportação dos dados em CSV',
        'Relatório em PDF por restaurante',
        'Versão executável disponível nas releases',
      ],
      en: [
        'Automatic collection of competitors’ menus',
        'Prices sorted from most to least expensive',
        'Data export to CSV',
        'PDF report per restaurant',
        'Executable version available in the releases',
      ],
    },
    highlights: {
      pt: [
        'Selenium (navegador headless) + BeautifulSoup para extrair os dados',
        'pandas para tratar e formatar os preços',
        'ReportLab para gerar os PDFs',
      ],
      en: [
        'Selenium (headless browser) + BeautifulSoup to extract data',
        'pandas to clean and format prices',
        'ReportLab to generate the PDFs',
      ],
    },
    role: {
      pt: 'A ideia do projeto foi minha. Desenvolvemos em uma equipe de 4 pessoas na faculdade (UNIVEM), e eu participei de parte do código.',
      en: 'The project idea was mine. We built it as a 4-person team in college (UNIVEM), and I wrote part of the code.',
    },
    tech: ['Python', 'Selenium', 'BeautifulSoup', 'pandas', 'ReportLab'],
    links: {
      live: 'https://github.com/UNIVEM-BCC-BSI/CPLP',
      code: 'https://github.com/UNIVEM-BCC-BSI/CPLP/blob/main/C%C3%B4digoFinal.py',
    },
    liveLabel: { pt: 'Repositório', en: 'Repository' },
    media: { kind: 'terminal' },
  },
];
