import {useEffect,useState} from 'react'
import {Clock} from 'lucide-react'

export default function Time({locale}:{locale:string}){
  const [now,set]=useState(new Date())
  useEffect(()=>{const id=setInterval(()=>set(new Date()),1000);return ()=>clearInterval(id)},[])
  return <time><Clock size={14}/>{now.toLocaleTimeString(locale)}</time>
}
