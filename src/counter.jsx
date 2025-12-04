import React from "react";

function Counter({ count,increment,decrement,reset,message }) {
  return ( 
    <>
      <h1> Counter : {count}</h1>
      <small> {message && <p style={{color:'red'}}>{message}</p>} </small>
      <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
        
      </div>
    </>
  );
}

export default Counter;
