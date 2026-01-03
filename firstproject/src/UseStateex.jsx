import React, { useState } from 'react'

function UseStateex() {
  const [name, setName] = useState("vamsi");
    const changeName=()=>
    {
        var a=prompt("enter a name: ")
        setName(a);
    }
    
    return(
      <>
      <div>
        <h2>{name}</h2>
        <button onClick={changeName}>change</button>
        <h1 className="text-red-300">Hello world!</h1>
      </div>
      </>
    )
}

export default UseStateex