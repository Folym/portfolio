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
