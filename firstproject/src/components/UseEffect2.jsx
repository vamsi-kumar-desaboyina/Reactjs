import React, { useEffect, useState } from 'react';

function UseEffect2() {
  const [third, setThird] = useState(0);

  useEffect(() => {
    console.log("third value changed:", third);
    alert("i will run on each render")
    
  });

  function f1()
  {
    setThird(third+1);
  }

  return (
    <div>
      <h1>{third}</h1>
      <button onClick={f1}>Increment</button>
    </div>
  );
}

export default UseEffect2;
