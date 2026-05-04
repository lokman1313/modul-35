import { Suspense, useState } from 'react';
import './App.css'
import Banner from './component/banner/Banner';
import Card from './component/cards/Card';
import Navbar from './component/navbar/Navbar'
import "@fontsource/sora";
import Footer from './component/footer/Footer';

const playersData= fetch('/playerData.json').then(res=>res.json())

function App() {

  const [coin,setCoin]=useState(8000)

  return (
    <div className='container mx-auto'>

    <Navbar coin={coin}></Navbar>

    <Banner></Banner>

    <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
    <Card playersData={playersData} setCoin={setCoin} coin={coin}></Card>
    </Suspense>

    <Footer></Footer>


    </div>
   
  )
}

export default App
