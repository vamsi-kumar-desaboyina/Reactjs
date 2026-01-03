import { useState } from "react";

function UsestateCounet() {
  const [count, setCount] = useState(0);
  const incvalue=()=>
  {
    setCount(count+1)
  }
  const decvalue=()=>
  {
    if(count>0) setCount(count-1)
  }
  return(
    <>
    <div>
      <h2>{count}</h2>
      <button onClick={incvalue}>increment</button>
      <button onClick={decvalue}>decrement</button>
    </div>
    </>
  )
}

export default UsestateCounet;


// const [count, setCount] = useState(0);

//   return (
//     <>
//       <h2>Count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>
//         +</button>
//     </>
//   );