import React, { useEffect, useState } from 'react';

function UseEffect5() {
  const [third, setThird] = useState(0);
  const [third1, setThird1] = useState(0);

  useEffect(() => {
    console.log("third value changed:", third);
    alert("i will run when third or third1 is changed")
    
  },[third,third1]);

  function f1()
  {
    setThird(third+1);
  }
  function f2()
  {
    setThird1(third1+1);
  }

  return (
    <div>
      <h1>{third} {third1}</h1>
      <button onClick={f1}>Increment</button><br/>
      <button onClick={f2}>Increment</button>
    </div>
  );
}

export default UseEffect5;
