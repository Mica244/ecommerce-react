
import './App.css'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import { CardProvider } from './contexto/CardProvider';
import Form  from './components/Form/Form';
import Home from './components/Home/Home';

function App() {

  return (
    <>
    <BrowserRouter>
    <CardProvider>
        <Header/>
        <Routes>
          <Route path='/' element={<ItemListContainer titulo={"Bienvenidos"}/>} />
          <Route path='/detail/:id'element={<ItemDetailContainer/>}/>
          <Route path='/form'element={<Form/>}/>
          <Route path='/home'element={<Home/>}/>
        </Routes>
        <Footer/>
    </CardProvider>
    </BrowserRouter>
    </>
  )
}

export default App
