import { createRoot } from 'react-dom/client'
import App, { App2 as Div, App3 } from './App'   //from은 파일명 중괄호 감싼거 확인 default는 안감싼다

createRoot(document.getElementById('root')).render(<div>
  <App />
  <Div />
  <App3 />
</div>)
