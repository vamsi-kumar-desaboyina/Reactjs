import React from "react";

function NonPrimitive() {
  // 1️⃣ Object
  const user = {
    name: "Vamsi",
    age: 22
  };

  // 2️⃣ Array
  const skills = ["JavaScript", "React", "Node"];

  // 3️⃣ Function
  const greet = () => {
    alert("hello");
    return "Hello from function";
  };

  //arrayof objects
  let aoo=[{a:'vamsi',b:12},{a:'vamsi11',b:1},{a:'vam',b:123232}]
  let r=aoo.map(value=>{
    return  <div>{value.a} {value.b}</div>;
  })

  return (
    <>
      <h2>Non-Primitive Datatypes in React</h2>

      {/* Object */}
      <h3>Object</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>

      {/* Array */}
      <h3>Array</h3>
      <ol>
        {skills.map((skill, index) => (
          <li>{skill}</li>
        ))}
      </ol>

      {/* Function */}
      <h3>Function</h3>
      {/* <p>{greet()}</p> */}
      <button onClick={greet}>Call Function</button>
      <div>{r}</div>
    </>
  );
}

export default NonPrimitive;
