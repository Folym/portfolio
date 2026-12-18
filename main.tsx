import {useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Terminal,Folder,MessageSquare,Maximize,Minimize,Clock,CornerDownLeft} from 'lucide-react'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/space-grotesk/latin-700.css'
import './style.css'
import Knot from './Knot'
import BlocksDialog from './GameDialog'
import SnakeDialog from './SnakeDialog'
import {profile} from './profile'
import {commands,pages,resolveCommand,englishProfile,type Page} from './languages'
function Time({locale}:{locale:string}){
  const [now,set]=useState(new Date())
  useEffect(()=>{const id=setInterval(()=>set(new Date()),1000);return ()=>clearInterval(id)},[])
  return <time><Clock size={14}/>{now.toLocaleTimeString(locale)}</time>
}
function App(){
  const [page,setPage]=useState<Page>('inicio')
  const [en,setEnglish]=useState(()=>{
    try{return localStorage.getItem('portfolio.language')!=='pt-BR'}catch{return true}
  })
  const locale=en?'en':'pt-BR'
  const p=en?englishProfile:profile
  const command=(key:Page)=>en?pages[key][0]:key
  useEffect(()=>{
    document.documentElement.lang=locale
    document.title=p.name+' | '+(en?'Portfolio':'Portfólio')
    try{localStorage.setItem('portfolio.language',locale)}catch{/* Storage disabled */}
  },[locale,en,p.name])
  const [playing,play]=useState<'tetris'|'snake'|null>(null)
  const GameDialog=playing==='snake'?SnakeDialog:BlocksDialog
  const [large,expand]=useState(false)
  const [error,warn]=useState(false)
  const input=useRef<HTMLInputElement>(null)
  const history=useRef<string[]>([])
  const index=useRef(0)
  const user=p.name.split(' ')[0].toLowerCase()
  function run(raw:string){
    const cmd=raw.trim().toLowerCase().replace(/^\//,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    if(!cmd){input.current?.focus();return}
    if(cmd==='tetris'||cmd==='snake'){
      input.current!.value=''
      index.current=history.current.length
      warn(false)
      play(cmd)
      return
    }
    history.current.push(cmd)
    index.current=history.current.length
    input.current!.value=''
    const key=resolveCommand(cmd)
    warn(!key)
    if(key) setPage(key)
  }
  const home=page==='inicio'
  return <div className={large?'shell large':'shell'}>
    {playing&&<GameDialog en={en} close={()=>{play(null);requestAnimationFrame(()=>input.current?.focus())}}/>}
    <header><button className="brand" onClick={()=>run(command('inicio'))}><Terminal size={29} strokeWidth={3}/>{user}<span>.dev</span></button>
      <div className="status"><b/>{en?'System online':'Sistema online'}</div><Time locale={locale}/>
      <div className="language" role="group" aria-label={en?'Language':'Idioma'}>
        <button lang="pt-BR" aria-label="Português" aria-pressed={!en} onClick={()=>setEnglish(false)}>PT</button>
        <button lang="en" aria-label="English" aria-pressed={en} onClick={()=>setEnglish(true)}>EN</button>
      </div>
    </header>
    <main>
      <div className="bar"><div className="dots"><b/><b/><b/></div>
        <span><Terminal size={16}/>{user}@portfolio: ~</span>
        <button aria-label={large?(en?'Restore':'Restaurar'):(en?'Expand':'Ampliar')} onClick={()=>expand(!large)}>{large?<Minimize/>:<Maximize/>}</button>
      </div>
      <section className={page}>
        <article aria-live="polite">
          <div className="command"><strong>❯</strong> {home?'whoami':command(page)}</div>
          {home?<><h1>{p.name}<span>.</span></h1><h2>{p.role}<span className="cursor"/></h2><p>{p.intro}</p></>:
          <><h3>{pages[page][en?2:1]}<span>.</span></h3>
          {page==='sobre'&&<><p>{p.about}</p><p>{p.languages}</p></>}
          {page==='formacao'&&<div className="project">{p.education}<small>{p.university}</small><span>{p.dates}</span><p>{p.thesis}</p></div>}
          {page==='stack'&&<div className="tags">{Object.entries(p.stack).map(([level,skills])=><div key={level}><h4>{level}</h4><div className="skills">{skills.map(s=><code key={s}>{s}</code>)}</div></div>)}</div>}
          {page==='experiencia'&&<>
            {p.jobs.map(([title,desc,workMode])=><div className="project" key={title}>
              {title}<small>{desc}</small><span>{workMode}</span>
            </div>)}
          </>}
          {page==='projetos'&&[
            {label:'DecTechnology',items:p.decProjects},
            {label:en?'Public Sector and Academic Projects':'Prefeitura e Universidade',items:p.otherProjects}
          ].map(({label,items})=><div className="collection" key={label}>
            <h4>{label} <span>/ {items.length}</span></h4>
            <div className="entries">{items.map(([title,desc,tech,repo])=>
              <div className="project" key={title}>{title}<small>{desc}</small><span>{tech}</span>
                {repo&&<a className="source" href={`${p.github}/${repo}`} target="_blank" rel="noopener noreferrer" aria-label={`GitHub · ${title}`}>{en?"View on GitHub":"Ver no GitHub"} ↗</a>}
              </div>
            )}</div>
          </div>)}
          {page==='contato'&&<div className="contacts">
            <div><span>Email: </span><a href={`mailto:${p.email}`}>{p.email}</a></div>
            <div><span>LinkedIn: </span><a href={p.linkedin} target="_blank" rel="noopener noreferrer">{p.linkedin}</a></div>
            <div><span>GitHub: </span><a href={p.github} target="_blank" rel="noopener noreferrer">{p.github}</a></div>
            <div><span>Instagram: </span><a href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener noreferrer">@{p.instagram}</a></div>
          </div>}
          {page==='help'&&<p>{en?'Type a command and press Enter, or click a shortcut. Use ↑ and ↓ to browse your history. Type home to return to the introduction.':'Digite um dos comandos abaixo e pressione Enter ou clique no atalho. Use ↑ e ↓ para percorrer o histórico. Digite inicio para voltar à apresentação.'}</p>}</>}
          <div className="actions">
            {home?<button className="primary" onClick={()=>run(command('projetos'))}><Folder/>{en?'View projects':'Ver projetos'}</button>:<button onClick={()=>run(command('inicio'))}>← {pages.inicio[en?2:1]}</button>}
            {page!=='contato'&&<button onClick={()=>run(command('contato'))}><MessageSquare/>{pages.contato[en?2:1]}</button>}
          </div>
        </article>
        {page!=='projetos'&&<Knot/>}
      </section>
      <footer>
        {error&&<span role="alert">{en?'Unknown command. Type help to see your options.':'Comando desconhecido. Digite help para ver as opções.'}</span>}
        <form onSubmit={e=>{e.preventDefault();run(input.current!.value)}}>
          <label htmlFor="cmd">{user}@portfolio<span>:~$</span></label>
          <input ref={input} id="cmd" autoComplete="off" spellCheck="false" aria-label={en?'Command':'Comando'} placeholder={en?'Type a command...':'Digite um comando...'} onKeyDown={e=>{
            if(e.key==='ArrowUp'||e.key==='ArrowDown'){
              e.preventDefault()
              index.current=Math.max(0,Math.min(history.current.length,index.current+(e.key==='ArrowUp'?-1:1)))
              e.currentTarget.value=history.current[index.current]??''
            }
          }}/>
          <button aria-label={en?'Run':'Executar'}><CornerDownLeft size={16}/></button>
        </form>
        <nav> {commands.map(c=><button key={c} aria-current={page===c?'page':undefined} onClick={()=>run(command(c))}>{command(c)}</button>)}</nav>
      </footer>
    </main>
  </div>
}
createRoot(document.getElementById('root')!).render(<App/>)
