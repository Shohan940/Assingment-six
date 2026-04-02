

import { Suspense, useState } from 'react';
import './App.css'
import Footers from './component/footer/Footers';
import Herobar from './component/HeroBar/Herobar';
import Navber from './component/Navber/Navber';
import OthersCard from './component/otherCard/OthersCard';
import Card from './component/Card/Card';
import { ToastContainer } from 'react-toastify';


const lodeData= async()=>{
  const res = await fetch('/Data.json');
  return res.json();
}

function App() {
  
  const [selectedProduct, setSelectedProduct] =useState([]);
  const [isCartView, setIsCartView] = useState(false);

  const data = lodeData();
  
  
  return (
    <>
      {!isCartView && <Navber selectedProduct={selectedProduct}/>}
      {!isCartView && <Herobar/>}
      { (
        <Suspense fallback={<div>Loading...</div>}>
          <Card data={data} selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct} setIsCartView={setIsCartView}/>
        </Suspense>
      )}
      {!isCartView && <OthersCard/>}
      {!isCartView && <Footers/>}

      <ToastContainer />
    </>
  )
}

export default App
