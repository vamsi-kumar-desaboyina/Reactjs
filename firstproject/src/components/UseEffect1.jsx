import React, { useEffect, useState } from 'react';

function UseEffect1() {
  const [third, setThird] = useState(0);

  useEffect(() => {
    alert("third value changed:", third);

    return () => {
      alert("cleanup for previous third value");
    };
  }, [third]);

  return (
    <div>
      <h1>{third}</h1>
      <button onClick={() => setThird(third + 1)}>Increment</button>
    </div>
  );
}

export default UseEffect1;
