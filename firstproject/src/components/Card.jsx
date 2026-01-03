import React from 'react'
import img1 from "../images/img1.jpg";


// import './Card.css'
function Card(props) {
  return (
    <>
    <div className='card'>
        <img src={props.imagepic}/>
        <h1>{props.username}</h1>
    <p>{props.domain}</p>
    <input type='submit' value="view profile"></input>
    </div>
    </>
  )
}

export default Card