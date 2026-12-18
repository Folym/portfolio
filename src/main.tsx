import {createRoot} from 'react-dom/client'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/space-grotesk/latin-700.css'
import './styles/global.css'
import './games/game.css'
import App from './app/App'

createRoot(document.getElementById('root')!).render(<App/>)
