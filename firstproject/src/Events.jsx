import React from 'react'

function Events() {
    const a=()=>
    {
        alert("hello");
    }
    const b=(value)=>
    {
        alert(`${value} passed `);
    }
    const c=()=>
    {
        b(10);
    }
    const handleClick = (value) => {
  return () => {
    alert(`${value} passed`);
  };
};

  return (
    <>
    <button onClick={a}>submit</button>
    <button onClick={c}>submit</button>
    <button onClick={()=>
    {
        b(20);
    }}>submit</button>
    
<button onClick={handleClick(10)}>Submit</button>
    </>
    
  )
}

export default Events