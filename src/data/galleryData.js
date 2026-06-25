// minha importação de imagens e vídeos para o projeto, cada um representando um membro da equipe com suas respectivas informações.
import ALE_INICIO from '../assets/imagem_alunos/alex.png'
import ALE_VIDEO from '../assets/video_alunos/alex.mp4'
import ALE_FIM from '../assets/quadro_alunos/alex_quadro.png'

// breno
import BRENO_INICIO from '../assets/imagem_alunos/breno.png'
import BRENO_VIDEO from '../assets/video_alunos/breno.mp4'
import BRENO_FIM from '../assets/quadro_alunos/breno_quadro.png'

// julia
import JULIA_INICIO from '../assets/imagem_alunos/julia.png'
import JULIA_VIDEO from '../assets/video_alunos/julia.mp4'
import JULIA_FIM from '../assets/quadro_alunos/julia_quadro.png'


// arthur f
import ARTHURF_INICIO from '../assets/imagem_alunos/arthur_F.png'
import ARTHURF_VIDEO from '../assets/video_alunos/Arthur_F.mp4'
import ARTHURF_FIM from '../assets/quadro_alunos/arthur_F_quadro.png'


// enrico
import ENRICO_INICIO from '../assets/imagem_alunos/enrico.png'
import ENRICO_VIDEO from '../assets/video_alunos/enrico.mp4'
import ENRICO_FIM from '../assets/quadro_alunos/enrico_quadro.png'


// lrarah
import LARA_INICIO from '../assets/imagem_alunos/lara.png'
import LARA_VIDEO from '../assets/video_alunos/lara.mp4'
import LARA_FIM from '../assets/quadro_alunos/lara_quadro.png'


// isabella
import ISA_INICIO from '../assets/imagem_alunos/isa.png'
import ISA_VIDEO from '../assets/video_alunos/isa.mp4'
import ISA_FIM from '../assets/quadro_alunos/isa_quadro.png'


// arthur s
import ARTHURS_INICIO from '../assets/imagem_alunos/porto.png'
import ARTHURS_VIDEO from '../assets/video_alunos/porto.mp4'
import ARTHURS_FIM from '../assets/quadro_alunos/porto_quadro.png'

// eco
import ECO_INICIO from '../assets/equipe_eco/Equipe_eco2.png'


const galleryPlaneData = [
  {
    fallbackColor: '#8d7cd3',
    accentColor: '#521bc7',
    textureSrc: ARTHURF_INICIO,
    videoSrc: ARTHURF_VIDEO,
    textureEndSrc: ARTHURF_FIM,
    position: { x: 1, y: 0 },    
    atuacao: 'Gestão de Backlog, Escopo de Negócio e Suporte de Interface',
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/seu-usuario-github',
    backgroundColor: '#b9bced',
    blob1Color: '#3840ba',
    blob2Color: '#4d2999',
    label: {
      word: 'Arthur Fonseca',
      pms: 'Product Owner',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#1d4b07',
    accentColor: '#2fff00',
    textureSrc: BRENO_INICIO,
    videoSrc: BRENO_VIDEO,
    textureEndSrc: BRENO_FIM,
    position: { x: -1, y: 0 }, 
    atuacao: 'Facilitação de Rituais, Organização de Tarefas e Gestão de Fluxo.',
    linkedinUrl: 'https://linkedin.com/in/perfil-do-arthur',
    githubUrl: 'https://www.linkedin.com/in/brenohbrito/?skipRedirect=true',
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/Breno-H-Brito',
    backgroundColor: '#b4f6a6',
    blob1Color: '#d04a0c',
    blob2Color: '#a38500',
    label: {
      word: 'Breno Henrique',
      pms: 'Scrum Master',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#952878',
    accentColor: '#c0238c',
    textureSrc: ISA_INICIO,
    videoSrc: ISA_VIDEO,
    textureEndSrc: ISA_FIM,
    position: { x: 1, y: 0 }, 
    atuacao: 'Análise de Viabilidade Financeira, Orçamento de Projeto e design UI & UX.',
    linkedinUrl: 'https://www.linkedin.com/in/isabella-dias-moura-ab4207265?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    githubUrl: 'https://github.com/Beullaa',
    backgroundColor: '#ff00d9',
    blob1Color: '#ce42da',
    blob2Color: '#c291d3',
    label: {
      word: 'Isabella Costa',
      pms: 'Finnceiro',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#13f2fa',
    accentColor: '#0df3fb',
    textureSrc: ALE_INICIO,   
    videoSrc: ALE_VIDEO,      
    textureEndSrc: ALE_FIM,
    position: { x: -1, y: 0 }, 
    atuacao: 'Arquitetura Fullstack, Engenharia de Gráficos 3D (Three.js) e Integração de Agentes de Inteligência Artificial',
    linkedinUrl: 'https://www.linkedin.com/in/alexander-yeri-quispe-vasquez',
    githubUrl: 'https://github.com/Vasquez-Alex',
    backgroundColor: '#16999f',
    blob1Color: '#07eaff',
    blob2Color: '#ff0000',
    label: {
      word: 'Alexander Vasquez',
      pms: 'Fullstack Dev',   
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#f592e8',
    accentColor: '#ff1ad5',
    textureSrc: JULIA_INICIO,
    videoSrc: JULIA_VIDEO,
    textureEndSrc: JULIA_FIM,
    position: { x: 1, y: 0 }, 
    atuacao: 'Engenharia de Front-end, Componentização Dinâmica (React), Arquitetura de UI e Responsividade de Layouts',
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/seu-usuario-github',
    backgroundColor: '#f8b4ef',
    blob1Color: '#830365',
    blob2Color: '#9653c6',
    label: {
      word: 'Julia Paiva',
      pms: 'Frontend Dev',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#1900ff',
    accentColor: '#052be8',
    textureSrc: ENRICO_INICIO,
    videoSrc: ENRICO_VIDEO,
    textureEndSrc: ENRICO_FIM,
    atuacao: 'Desenvolvimento de Entidades Java, Mapeamento de Regras de Negócio de Fornecedores e Faturas',
    position: { x: -1, y: 0 },
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/seu-usuario-github',
    backgroundColor: '#a5aef4',
    blob1Color: '#2f20d0',
    blob2Color: '#190763',
    label: {
      word: 'Enrico Franck',
      pms: 'backend Dev',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#ff0000',
    accentColor: '#fc5d5d',
    textureSrc: LARA_INICIO,
    videoSrc: LARA_VIDEO,
    textureEndSrc: LARA_FIM,
    position: { x: 1, y: 0 }, 
    atuacao: 'Design de Interface, Criação de Identidade Visual e Desenvolvimento de Prototipagem Interativa',
    linkedinUrl: 'https://www.linkedin.com/in/larahgabriella',
    githubUrl: 'https://github.com/larahgabriella03',
    backgroundColor: '#eb3e3e',
    blob1Color: '#ca8080',
    blob2Color: '#ca8686',
    label: {
      word: 'Larah Gabriella',
      pms: 'Designer e Marketing',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#bcd541',
    accentColor: '#e5ec65',
    textureSrc: ARTHURS_INICIO,
    videoSrc: ARTHURS_VIDEO,
    textureEndSrc: ARTHURS_FIM,
    position: { x: -1, y: 0 }, 
    atuacao: 'Manutenção de Componentes de Interface e Ajustes Pontuais de Layout Front-end', 
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/seu-usuario-github',
    backgroundColor: '#e4eea2',
    blob1Color: '#e86841',
    blob2Color: '#d5ea33',
    label: {
      word: 'Arthur Souza',
      pms: 'frontend Dev',
      color: '#1a1a1a',
    },
  },
  {
    fallbackColor: '#cc00ff',
    accentColor: '#6c0570',
    textureSrc: ECO_INICIO,
    videoSrc: ALE_VIDEO,
    textureEndSrc: ALE_FIM,
    position: { x: 1, y: 0 },  
    linkedinUrl: 'https://www.linkedin.com/in/seu-usuario-linkedin',
    githubUrl: 'https://github.com/seu-usuario-github',
    backgroundColor: '#bd76d7',
    blob1Color: '#6a5cce',
    blob2Color: '#7d7ecc',
    label: {
      word: 'EQUIPE ECHOVISION',
      pms: 'União e Diversidade',
      color: '#1a1a1a',
    },
  },
]

export { galleryPlaneData }