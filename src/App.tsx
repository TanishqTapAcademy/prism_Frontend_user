import './App.css'
import { AppRoutes } from './routes/AppRoutes'
import astronaut from './assets/astronaute.png'

function App() {
  return (
    <>
      <AppRoutes />
      <img
        src={astronaut}
        alt=""
        className="floating-astronaut"
      />
    </>
  )
}

export default App
