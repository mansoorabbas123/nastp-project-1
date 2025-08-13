import { useEffect, useState } from 'react';
import {Layout} from '../components/Layout';

export function HomePage(){
  const [render, setRender] = useState(false);
  const [counter, setCounter] = useState(0);
  const [show,setShow] = useState(false)

  useEffect(()=>{
    console.log("use effect HomePage");
  },[render,counter])




  return <>
    <h2>Home Page</h2>
    <button onClick={()=> setRender(!render) }> Click</button>
    <br />
    {counter}
    <button onClick={()=> setCounter(counter+1) }> Icrement</button>
    <button onClick={() => setShow(true)}>Show Test Component</button>
    {
      show && <Test onClose={() => setShow(false)} />
    }
  </>
}


function Test({onClose}) {
  useEffect(() => {
        return () => console.log("unmount");
  },[])
  return <div> test
    <button onClick={onClose}>Close Test Component</button>
  </div>
}