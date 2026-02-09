import logo from './logo.svg';
import './App.css';
import React from 'react';
import { useState  } from 'react';

function App() {


  
  const[count,setCount]=useState(0)
   function decreaseHandler()
   {
      console.log("decreasing the value");
      setCount(count-1);
   }
   function increaseHandler()
   {
      console.log("decreasing the value");
      setCount(count+1);
   }

  function resetHandler()
  {
    setCount(0);
  }

  return (
    <div className="App"> 

       <div>Increment and Decrement</div>

       <div className="middleSection"> 
        <button onClick={decreaseHandler}>-</button>
        <div>{count}  </div>
        <button onClick={increaseHandler}>+</button>
       </div>

       <div className='resetBtn'>
        <button onClick={resetHandler}>RESET</button>
       </div>



      
    </div>
  );
}

export default App;
