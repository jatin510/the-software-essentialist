import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainPage } from './pages/mainPages';

function App() {

  return (
    <BrowserRouter>
      <meta name="color-scheme" content='light only'></meta>
      <Routes>
        <Route path="/" element={<MainPage />} ></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
