import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Events from './Events.jsx'
import Pdatatypes from './Pdatatypes.jsx'
import NonPrimitive from './NonPrimitive.jsx'
import UsestateCounet from './UsestateCounet.jsx'
import UseStateex from './UseStateex.jsx'
// import './index.css'
import Card from './components/Card.jsx'
import './components/Card.css'
import Form from './components/Form.jsx'
import img1 from "./images/img1.jpg";
import img2 from "./images/img2.jpg";
import img3 from "./images/img3.jpg";
import img4 from "./images/img4.jpg";
import img5 from "./images/img5.jpg";
import img6 from "./images/img6.jpg";
import img7 from "./images/img7.jpg";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App isLoggedIn={true}/>
    <App isLoggedIn={false}/> */}
    {/* App() */}
    {/* <Events/> */}
    {/* <Pdatatypes/> */}
    {/* <NonPrimitive/> */}
    {/* <UsestateCounet/> */}
    {/* <UseStateex/> */}
    <div className='cards'>
      <Card username="vamsi" domain="Fullstack developer" imagepic={img1}/>
    <Card username="kumar" domain="Java Fullstack developer" imagepic={img2}/>
    <Card username="lalith" domain="Frontend developer" imagepic={img3}/>
    <Card username="nanda" domain="Backend developer" imagepic={img4}/>
    <Card username="desaboyina" domain="Java developer" imagepic={img5}/>
    <Card username="lalithananda" domain="Software developer" imagepic={img6}/>
    <Card username="virat" domain="developer" imagepic={img7}/>
    <Card username="vamsi" domain="Fullstack developer" imagepic={img1}/>
    <Card username="kumar" domain="Java Fullstack developer" imagepic={img2}/>
    <Card username="lalith" domain="Frontend developer" imagepic={img3}/>
    <Card username="nanda" domain="Backend developer" imagepic={img4}/>
    <Card username="desaboyina" domain="Java developer" imagepic={img5}/>
    <Card username="lalithananda" domain="Software developer" imagepic={img6}/>
    <Card username="virat" domain="developer" imagepic={img7}/>
    <Card username="vamsi" domain="Fullstack developer" imagepic={img1}/>
    <Card username="kumar" domain="Java Fullstack developer" imagepic={img2}/>
    <Card username="lalith" domain="Frontend developer" imagepic={img3}/>
    <Card username="nanda" domain="Backend developer" imagepic={img4}/>
    <Card username="desaboyina" domain="Java developer" imagepic={img5}/>
    <Card username="lalithananda" domain="Software developer" imagepic={img6}/>
    <Card username="virat" domain="developer" imagepic={img7}/>
    <Card username="vamsi" domain="Fullstack developer" imagepic={img1}/>
    <Card username="kumar" domain="Java Fullstack developer" imagepic={img2}/>
    <Card username="lalith" domain="Frontend developer" imagepic={img3}/>
    <Card username="nanda" domain="Backend developer" imagepic={img4}/>
    <Card username="desaboyina" domain="Java developer" imagepic={img5}/>
    <Card username="lalithananda" domain="Software developer" imagepic={img6}/>
    <Card username="virat" domain="developer" imagepic={img7}/>
    
    </div>

    {/* <Form/> */}

  </StrictMode>,
)
