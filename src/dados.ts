// Todo o texto do site fica aqui, em português e em inglês.
// Para incluir um trabalho, copie um bloco de `trabalhos` nas duas línguas
// e coloque as imagens em public/imagens (nome.webp e nome-720.webp).

export type Lingua = 'pt' | 'en';

export const contatos = {
  email: 'joaobdebossan@gmail.com',
  whatsapp: 'https://api.whatsapp.com/send?phone=5522999964431',
  linkedin: 'https://www.linkedin.com/in/joaodebossan/',
  github: 'https://github.com/joaodebossan',
};

const enderecos = {
  magic: 'https://themagicpawsshop.com/',
  amora: 'https://gestaoamora.vercel.app/',
  saquanav: 'https://saquanav-v3.onrender.com/',
};

export const textos = {
  pt: {
    lang: 'pt-BR',
    caminho: '/',
    titulo: 'João Debossan, desenvolvedor full stack',
    descricao: 'Desenvolvedor full stack no Rio de Janeiro. Vim da logística e hoje faço sites, sistemas e automações.',
    pular: 'Ir para o conteúdo',
    inicio: 'João Debossan, início',
    secoes: 'Seções',
    menu: { sobre: 'Sobre', trabalhos: 'Trabalhos', contato: 'Contato' },
    trocar: { sigla: 'EN', nome: 'English version' },
    fotoAlt: 'João Debossan, de óculos e barba, em frente ao computador',
    ola: ['Oi, eu sou', 'o João.'],
    resumo: 'Desenvolvedor full stack no Rio de Janeiro. Faço sites, sistemas e automações.',
    sobreTitulo: 'Antes do código, a logística.',
    sobre1:
      'Trabalhei no setor logístico até migrar para a tecnologia. Desde 2025 atuo na área, com suporte helpdesk, desenvolvimento web full stack e desenvolvimento de automações.',
    sobre2: [
      'Hoje sou desenvolvedor full stack na ',
      ', mantida pela ',
      '. Lá criamos sistemas para agências: aprovação de peças, auditoria de mídia e treinamento. Também estudo Engenharia de Software na Universidade de Vassouras.',
    ],
    trabalhosTitulo: 'Alguns trabalhos',
    visitar: 'Visitar o site',
    novaAba: ', abre em nova aba',
    contatoTitulo: 'Vamos conversar?',
    trabalhos: [
      {
        id: 'magic',
        nome: 'The Magic Paws',
        endereco: enderecos.magic,
        texto: 'Loja virtual de brinquedos e cuidados para cães e gatos, de uma equipe de saúde bucal pet da Flórida.',
        feito: 'Loja em Shopify',
        alt: 'Página inicial da loja The Magic Paws, com um cachorro tendo os dentes limpos',
      },
      {
        id: 'amora',
        nome: 'Amora Gestão',
        endereco: enderecos.amora,
        texto: 'Site e sistema de uma empresa que cuida da rotina de clínicas de psicologia: agenda, e\u2011mails, tarefas e notas em um só lugar.',
        feito: 'Next.js e PostgreSQL',
        alt: 'Página inicial da Amora Gestão, com o título Sua clínica em boas mãos',
      },
      {
        id: 'saquanav',
        nome: 'SaquaNav',
        endereco: enderecos.saquanav,
        texto: 'Moradores de Saquarema registram problemas da cidade e acompanham a resposta. Nasceu na faculdade, onde gerencio a equipe.',
        feito: 'Python, FastAPI e PostgreSQL',
        alt: 'Página inicial do SaquaNav, com o mapa das ruas de Saquarema',
      },
    ],
  },
  en: {
    lang: 'en',
    caminho: '/en/',
    titulo: 'João Debossan, full-stack developer',
    descricao: 'Full-stack developer in Rio de Janeiro. I came from logistics and now build websites, systems and automations.',
    pular: 'Skip to content',
    inicio: 'João Debossan, top of page',
    secoes: 'Sections',
    menu: { sobre: 'About', trabalhos: 'Work', contato: 'Contact' },
    trocar: { sigla: 'PT', nome: 'Versão em português' },
    fotoAlt: 'João Debossan, with glasses and a beard, in front of his computer',
    ola: ['Hi, I’m', 'João.'],
    resumo: 'Full-stack developer in Rio de Janeiro, Brazil. I build websites, systems and automations.',
    sobreTitulo: 'Before code, logistics.',
    sobre1:
      'I worked in logistics before moving into tech. Since 2025 I’ve been working in the field, with helpdesk support, full-stack web development and automation.',
    sobre2: [
      'Today I’m a full-stack developer at ',
      ', backed by ',
      '. We make software for agencies: creative approval, media auditing and training. I’m also studying Software Engineering at Universidade de Vassouras.',
    ],
    trabalhosTitulo: 'Selected work',
    visitar: 'Visit the site',
    novaAba: ', opens in a new tab',
    contatoTitulo: 'Shall we talk?',
    trabalhos: [
      {
        id: 'magic',
        nome: 'The Magic Paws',
        endereco: enderecos.magic,
        texto: 'Online store with toys and care products for dogs and cats, from a mobile pet dental team in Florida.',
        feito: 'Shopify store',
        alt: 'The Magic Paws home page, showing a dog having its teeth cleaned',
      },
      {
        id: 'amora',
        nome: 'Amora Gestão',
        endereco: enderecos.amora,
        texto: 'Website and system for a company that runs the daily routine of psychology practices: calendar, email, tasks and notes in one place.',
        feito: 'Next.js and PostgreSQL',
        alt: 'Amora Gestão home page, in Portuguese, with a woman sitting on a stool',
      },
      {
        id: 'saquanav',
        nome: 'SaquaNav',
        endereco: enderecos.saquanav,
        texto: 'People in Saquarema, Brazil, report problems around the city and follow the response. It started at university, where I manage the team.',
        feito: 'Python, FastAPI and PostgreSQL',
        alt: 'SaquaNav home page, in Portuguese, with a street map of Saquarema',
      },
    ],
  },
};
