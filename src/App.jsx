import { Suspense } from 'react';
import './App.css'
import Bowler from './Components/Bowler';
import Crickters from './Components/Crickters';



const crickterData = ()=>{
  const fatchData = fetch('/object.json').then((res)=> res.json())
  return fatchData;
}


function App() {

  const crickters = crickterData();

  return (
    <div>
    <div >
      <Suspense  fallback={<p>Loading....</p>}>
          <Crickters crickterData={crickters} ></Crickters>
      </Suspense>
  
    </div>
     
    
    </div>
  )
}

export default App
