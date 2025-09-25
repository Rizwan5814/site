// import logo from './logo.svg';
// import { useState } from 'react';
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Arart from './components/Arart';
// import About from './components/About';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   // Link,
// } from "react-router-dom";

// let user = 'Rizwan'  


function App() {
  const [alert,setAlert] =useState(null);
const showAlert=(massage,type)=>{
setAlert({
  msg:massage,
  type:type
})
setTimeout(() => {
  setAlert(null)
}, 1500);
}

const [color,setColor] = useState("#ffffff")
const handelColorChange=(e)=>{
  setColor(e.target.value)
}
const [mode,setMode] = useState('light');
const toggleMode=()=>{
  if(mode==="light")
    {setMode("dark")
      document.body.style.backgroundColor=color;
      // document.body.style.color="white"
      showAlert("Dark Mode has been enabled","success");
    }
  else{setMode("light")
      document.body.style.backgroundColor="white"
      // document.body.style.color="black"
showAlert("Light Mode has been enabled","success");
  }
}



  return (
    <>
    {/* <Router> */}
<Navbar title="M.Rizwan" aboutText = "About Us" mode = {mode} toggleMood={toggleMode} color={handelColorChange} />
{/* <Navbar/> */} 
<Arart alert={alert}/>
<div className="container">
  {/* <Routes>
          <Route exact path="/About" element={<About/>} />
          <Route exact path="/" element={<TextForm heading="Enter a text to Analyze blow" mode={mode} showAlert={showAlert}/>}/>
  </Routes> */}

{/* <About/> */}
<TextForm heading="Enter a text to Analyze blow" mode={mode} showAlert={showAlert}/>
</div>
{/* </Router> */}
    </>
  );
}

export default App;
