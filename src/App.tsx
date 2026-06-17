import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './routes'
import { AppProvider } from './app/AppContext'
import './index.css'

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  )
}

export default App
