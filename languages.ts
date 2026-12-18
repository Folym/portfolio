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
  intro:'I build full-stack web applications and automate workflows. I also configure large language models (LLMs) and build retrieval-augmented generation (RAG) systems.',
  about:'I work with Python, JavaScript, Java, TypeScript and Node.js. I enjoy solving problems with a team, especially when a project calls for learning a new tool or finding a simpler way to get something done.',
  education:'Bachelor’s degree in Computer Science',
  dates:'Feb 2021 – Nov 2024',
  thesis,
  languages:'Portuguese (native) · English (fluent)',
  stack:{'Tools and Technologies':profile.stack['Ferramentas e Tecnologias'].map(s=>s==='Bancos relacionais'?'Relational databases':s)},
  jobs:[
    ['DecTechnology','I build web interfaces and APIs for healthcare, e-commerce and marketing analytics applications. I also refine Smartinho’s customer support workflows for Dr. Smart.','Remote'],
    ['Marketing Data Analyst · Funada','I automated data extraction and organization in spreadsheets, accompanied sales reps on customer visits and managed sponsorship proposals.','On-site'],
    ['Software Development Intern','I worked on a chatbot for the City of Presidente Prudente. I configured language models, automated data preparation and built responsive interfaces.','Remote']
  ],
  decProjects:[
    ['Smartinho · Dr. Smart','Smartinho is a language model designed for customer support at Dr. Smart. I write code for support workflows in n8n and adjust automated conversations in Datacrazy.','LLM · n8n · Datacrazy'],
    ['Care Coordination Center','I updated the API and monitoring interface to include head nurses and filter available staff by group.','React · TypeScript · Java · Spring Boot'],
    ['Dr. Smart Saúde Online Store','I built screens for managing standalone products and tracking orders. I also built the backend for password resets using verification codes sent by email.','Next.js · TypeScript · Java · Spring Boot'],
    ['Dr. Smart Saúde Portal','I updated the session refresh logic to keep subscribers signed in across browser tabs.','Next.js · React · TypeScript'],
    ['Marketing Analytics','I added video playback to post previews, refined date filters and organized saved links by user and company.','React · TypeScript'],
    ['Banco Central · Beneficiary Data','I added a CSV export feature so users can search an Oracle database by name and download matching records.','Java · Spring Boot · Oracle']
  ],
  otherProjects:[
    ['AI Assistant for Public Services','I helped build an assistant that answers questions about public services using official documents from the City of Presidente Prudente.','Python · Flask · Llama 2 · LangChain · SQL'],
    ['Knee X-ray Analysis',thesis,'Computer vision · Machine learning'],
    ['Image Processing','I implemented image filters in C# using two approaches. One reads individual pixels with GetPixel. The other accesses the pixel buffer directly with LockBits.','C# · Image processing','ProcessamentoImagens'],
    ['Morphological Operations','I applied dilation, erosion, opening and closing to modify shapes in images.','C# · Mathematical morphology','Operadores-Morfologicos'],
    ['Contour Tracing','I wrote an algorithm that follows object boundaries in binary images.','C# · Computer vision','Extracao-de-Contornos'],
    ['Messaging System','I built a messaging system with separate menus for administrators and users, server registration and message delivery.','C++ · File I/O','SistemaMensagens'],
    ['Robot Grid Exploration','I simulated a robot exploring a grid in search of rewards. The robot tracks visited cells and uses a stack to retrace its steps.','C++ · Stacks · 2D arrays','RoboVarredura'],
    ['Text Editor','I built a text editor in C to open, edit and save text files. I added paragraph formatting, organized the text with linked lists and explored generalized linked lists for nested data.','C · Linked lists · Generalized linked lists','Editor-de-Texto'],
    ['Huffman Tree','In my Data Structures II course, I built a Huffman tree using a linked list sorted by symbol frequency.','C++ · Data structures','Huffman-Tree']
  ]
}
