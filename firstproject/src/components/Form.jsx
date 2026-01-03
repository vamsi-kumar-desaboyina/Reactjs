import React, { useState } from 'react'

function Form() {
    const[fullName,setFullName]=useState("");
    const changeHandler=(e)=>
    {
        setFullName(e.target.value);
        console.log(e.target.value);
        
    }
    console.log(fullName,"vamsi")
    const[age,setAge]=useState(0);
    const changeHandlerAge=(e)=>
    {
        setAge(e.target.value);
        console.log(e.target.value);
        
    }
    console.log(fullName,age)
    const submitHandler=(e)=>
    {
        e.preventDefault();
        const data={fullName,age}
        console.log(data);
    }
  return (
    
    <>
    <div>Form</div>
    
            <form onSubmit={submitHandler}>
                <fieldset>
                    <legend>Registration</legend>
                    <input type='text' placeholder='full name' onChange={changeHandler} value={fullName} maxLength={10}/>
            <input type='number' placeholder='age' onChange={changeHandlerAge} value={age} maxLength={5}/>
            <input type='submit' />
                </fieldset>
                
            </form>
        
    </>
  )
}

export default Form