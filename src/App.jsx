import {HashRouter, Route, Routes} from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Work from './pages/Work';
import Resume from './pages/Resume';
import About from './pages/About';
import Footer from './components/Footer';       
import './index.css'

function App() {
  return (
    <HashRouter>
      <Header>
      <Routes>
       <Route path="/"element={<Home/>}/>
       <Route path="/about"element={<About/>}/>
       <Route path="/work"element={<Work/>}/>
       <Route path="/resume"element={<Resume/>}/>
      </Routes>
      </Header>
      <Footer />
    </HashRouter>
  )
}
export default App
