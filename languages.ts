import {profile} from './profile'

export const pages = {
  inicio:['home','Início','Home'],
  sobre:['about','Sobre','About'],
  experiencia:['experience','Experiência','Experience'],
  formacao:['education','Formação','Education'],
  projetos:['projects','Projetos','Projects'],
  stack:['stack','Tecnologias','Technologies'],
  contato:['contact','Contato','Contact'],
  help:['help','Ajuda','Help']
} as const
export type Page = keyof typeof pages
export const commands = Object.keys(pages) as Page[]
export function resolveCommand(cmd:string){
  if(cmd==='whoami') return 'inicio'
  if(cmd==='ajuda') return 'help'
  return commands.find(key=>key===cmd || pages[key][0]===cmd)
}

const thesis = 'For my undergraduate thesis at Unoeste, I used computer vision and machine learning to detect abnormalities in knee X-rays.'
export const englishProfile = {
  ...profile,
  role:'Software Engineer',
  intro:'I build web applications from front end to back end. I configure LLMs, build RAG systems and automate workflows.',
  about:'I’m a software developer skilled in Python, JavaScript, Java, TypeScript and Node.js. I’m eager to grow professionally and work with teams to build efficient solutions. I’m known for solving problems, overcoming obstacles and learning new skills quickly when needed.',
  education:'Bachelor’s degree in Computer Science',
  dates:'Feb 2021 – Nov 2024',
  thesis,
  languages:'Native Portuguese · Fluent English',
  stack:{'Tools and Technologies':profile.stack['Ferramentas e Tecnologias'].map(s=>s==='Bancos relacionais'?'Relational databases':s)},
  jobs:[
    ['DecTechnology','I work on the frontend and backend of healthcare, e-commerce and marketing analytics applications. I also refine Smartinho’s customer support workflows for Dr. Smart.','Remote'],
    ['Marketing Data Analyst · Funada','I automated data extraction and organization in spreadsheets, joined sales teams on their routes and managed sponsorship proposals.','On-site'],
    ['Software Development Intern','At the City of Presidente Prudente, I tuned language models, automated data preparation and built responsive interfaces.','Remote']
  ],
  decProjects:[
    ['Smartinho · Dr. Smart','Smartinho is a language model designed for customer support at Dr. Smart. I update the code behind support workflows in n8n and refine conversation automation in Datacrazy.','LLM · n8n · Datacrazy'],
    ['Care Coordination Center','I updated the API and monitoring interface to include head nurses and filter available staff by group.','React · TypeScript · Java · Spring Boot'],
    ['Dr. Smart Saúde E-commerce','I built screens for managing individual products and tracking orders. On the backend, I implemented password recovery using a code sent by email.','Next.js · TypeScript · Java · Spring Boot'],
    ['Dr. Smart Saúde Portal','I updated session renewal to keep subscribers signed in consistently across browser tabs.','Next.js · React · TypeScript'],
    ['Marketing Analytics','I added video playback to post previews, refined date filters and organized saved links by user and company.','React · TypeScript'],
    ['Banco Central · Beneficiary Data','I implemented CSV exports for name searches against an Oracle database.','Java · Spring Boot · Oracle']
  ],
  otherProjects:[
    ['AI Assistant for Public Services','I helped build an assistant that answers questions about public services using official documents from the City of Presidente Prudente.','Python · Flask · Llama 2 · LangChain · SQL'],
    ['Knee X-ray Analysis',thesis,'Computer vision · Machine learning'],
    ['Image Processing','I implemented image filters in C# both with and without direct access to image memory.','C# · Image processing','ProcessamentoImagens'],
    ['Morphological Operators','I applied dilation, erosion, opening and closing to modify shapes in images.','C# · Mathematical morphology','Operadores-Morfologicos'],
    ['Contour Tracing','I implemented a contour-following algorithm to trace object boundaries in black-and-white images.','C# · Computer vision','Extracao-de-Contornos'],
    ['Messaging System','I built a messaging system with separate menus for administrators and users, server registration and message delivery.','C++ · File storage','SistemaMensagens'],
    ['Robot Traversal Simulation','I simulated a robot exploring a grid in search of rewards. I used a stack to track its path and marked each visited position.','C++ · Stacks · Arrays','RoboVarredura'],
    ['Text Editor','I built a text editor in C to open, edit and save text files. I used linked lists to organize the text and added paragraph formatting options.','C · Linked lists · Generalized lists','Editor-de-Texto'],
    ['Huffman Tree','In Data Structures II, I used a sorted linked list to build a Huffman tree from the frequency of symbols in a text.','C++ · Data structures','Huffman-Tree']
  ]
}
