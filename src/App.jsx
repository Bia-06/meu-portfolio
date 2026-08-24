import React, { useState, useEffect, createContext, useContext } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const content = {
  pt: {
    nav: {
      home: 'Ínicio',
      about: 'Sobre',
      skills: 'Habilidades',
      projects: 'Projetos',
      contact: 'Contato',
    },
    hero: {
      greeting: '<Olá, eu sou a',
      name: 'Beatriz',
      title: 'Desenvolvedora Full Stack',
      description: 'Apaixonada por criar soluções modernas e impactantes usando a tecnologia.',
    },
    about: {
      title: 'Sobre Mim',
      p1: 'Sou a Beatriz Pires, tenho 21 anos e sou apaixonada por entender como as coisas funcionam por trás da interface. Tenho me aprofundado em desenvolvimento web, arquitetura de sistemas e inteligência artificial.',
      p2: 'Busco criar aplicações onde a lógica seja limpa e o desempenho seja prioridade. Quero desenvolver soluções que resolvam problemas reais de forma inteligente. Estou pronta para novos desafios e parcerias.',
    },
    skills: {
      title: 'Minhas Habilidades',
      subtitle: 'Tecnologias e ferramentas que utilizo para criar soluções incríveis',
    },
    projects: {
      title: 'Projetos',
      subtitle: 'Uma seleção dos meus trabalhos recentes.',
      p1: {
        title: 'GerenciaDin',
        description: 'Aplicação web Fullstack desenvolvida para simplificar o controle de receitas e despesas pessoais. Interface moderna, intuitiva e segura, permitindo que o usuário visualize sua saúde financeira através de dashboards e calendários interativos.',
        tag: 'Website',
      },
      p2: {
        title: 'AmorimHub',
        description: 'Sistema de gestão operacional completo (PWA) para uma rede de restaurantes, em uso diário em produção. Controla acessos por papel, checklists por setor e turno, anotações de turno, compras, recrutamento e bonificação da equipe — tudo em tempo real, com autocadastro e aprovação de usuários. Projeto privado, desenvolvido sob medida para o Grupo Amorim.',
        tag: 'Website',
      },
      p3: {
        title: 'Contrata Match',
        description: 'Plataforma de recrutamento especializada no ramo gastronômico e comercial. Reúne uma área pública para candidatos se cadastrarem em vagas e um painel administrativo completo para as empresas — com gestão de vagas, triagem de currículos e acompanhamento de candidaturas em tempo real.',
        tag: 'Website',
      },
      p4: {
        title: 'Grupo Amorim',
        description: 'Plataforma multi-unidade para uma rede de restaurantes, desenvolvida como monorepo. Reúne os sites do Bar do Amorim (Marília e Garça), Seu Batista e Seu Grego — cada um com identidade visual própria, cardápio dinâmico e painel administrativo. O sistema permite ao cliente gerenciar produtos, categorias, fotos e preços em tempo real, com estrutura compartilhada e banco de dados único.',
        tag: 'Monorepo',
      },
      p5: {
        title: 'MyPersonal Library',
        description: 'Uma aplicação web moderna com interface intuitiva para gerenciar acervo bibliográfico, empréstimos e devoluções de forma eficiente.',
        tag: 'Website',
      },
      p6: {
        title: 'Comparador de Preços (CPLP)',
        description: 'Um aplicativo que compara preços de restaurantes e lanchonetes para você fazer a melhor escolha.',
        tag: 'App',
      },
      viewCode: 'Ver Código',
      viewProject: 'Ver Projeto',
    },
    contact: {
      title: 'Vamos Conversar',
      subtitle: 'Estou disponível para novas oportunidades e conexões. Sinta-se à vontade para me enviar uma mensagem!',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      send: 'Enviar Mensagem',
    },
    footer: 'Desenvolvido com Tailwind, React, HTML, JavaScript e muito ☕ por Beatriz Pires. 2026.',
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Beatriz',
      title: 'Full Stack Developer',
      description: 'Passionate about creating modern and impactful solutions using technology.',
    },
    about: {
      title: 'About Me',
      p1: 'I am Beatriz Pires, 21 years old, and I am passionate about understanding how software works under the hood. I have been focusing on Web Development, Systems Architecture, and Artificial Intelligence.',
      p2: 'My goal is to build applications where clean logic and performance are top priorities. I strive to develop intelligent solutions that solve real-world problems. I am ready for new challenges and collaborations.',
    },
    skills: {
      title: 'My Skills',
      subtitle: 'Technologies and tools I use to create amazing solutions',
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of my recent work.',
      p1: {
        title: 'GerenciaDin',
        description: 'A full-stack web application developed to simplify the control of personal income and expenses. Its modern, intuitive, and secure interface allows users to visualize their financial health through interactive dashboards and calendars.',
        tag: 'Website',
      },
      p2: {
        title: 'AmorimHub',
        description: 'A complete operational management system (PWA) for a restaurant chain, in daily production use. It handles role-based access, checklists by sector and shift, shift reports, purchasing, recruitment, and staff bonuses — all in real time, with user self-registration and approval. A private project, custom-built for Grupo Amorim.',
        tag: 'Website',
      },
      p3: {
        title: 'Contrata Match',
        description: 'A recruitment platform specialized in the food-service and retail industry. It combines a public area where candidates apply for openings with a full admin panel for companies — featuring job management, résumé screening, and real-time application tracking.',
        tag: 'Website',
      },
      p4: {
        title: 'Grupo Amorim',
        description: 'A multi-unit platform for a restaurant chain, built as a monorepo. It brings together the websites of Bar do Amorim (Marília and Garça), Seu Batista and Seu Grego — each with its own visual identity, dynamic menu, and admin dashboard. The system lets the client manage products, categories, photos, and prices in real time, with shared structure and a single database.',
        tag: 'Monorepo',
      },
      p5: {
        title: 'MyPersonal Library',
        description: 'A modern web application with an intuitive interface to efficiently manage library collections, loans, and returns.',
        tag: 'Website',
      },
      p6: {
        title: 'Price Comparator (CPLP)',
        description: 'An application that compares restaurant and snack bar prices to help you make the best choice.',
        tag: 'App',
      },
      viewCode: 'View Code',
      viewProject: 'View Project',
    },
    contact: {
      title: "Let's Talk",
      subtitle: "I'm available for new opportunities and connections. Feel free to send me a message!",
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
    },
    footer: 'Built with Tailwind, React, HTML, JavaScript and lots of ☕ by Beatriz Pires. 2026.',
  },
};

const SettingsContext = createContext();

function SettingsProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('pt');

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove('light', 'dark');

    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  const toggleLanguage = () => setLanguage(language === 'pt' ? 'en' : 'pt');
  const t = content[language];

  return (
    <SettingsContext.Provider value={{ theme, toggleTheme, language, toggleLanguage, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </SettingsProvider>
  );
}