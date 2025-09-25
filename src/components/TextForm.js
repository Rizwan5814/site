import React ,{useState} from 'react'
export default function TextForm(props) {
    const [text , setText] = useState('')
    const onDate=(event)=>{

        console.log("Dara is Updated");
        setText(event.target.value)
    }

    const uperCase=()=>{
        console.log("Conveat into UpperCase"+text)
        props.showAlert("Text Convert into UpperCase!","success")
         let newText = text.toUpperCase()
        setText(newText);
        // setText("Data in Upper Case")
    }
    const lowerCase=()=>{
      console.log("Conver into Lower Case" + text);
        props.showAlert("Text Convert into LowerCase!","success")

      let newText2 = text.toLowerCase();
      setText(newText2);
    }
    const clear=()=>{
      let newText = " ";
      setText(newText);
        props.showAlert("Text is cleared!","success")

    }
        const handelCopy=()=>{
        let text = document.getElementById("mybox");
        text.select();

        // text.setSelectionRange(0,9999);
        navigator.clipboard.writeText(text.value);
        props.showAlert("Text Coped Successfully!","success")

    }
    
    const removeSpace=()=>{
      let removSp = text.split(/[ ]+/);
      setText(removSp.join(" "))
        props.showAlert("Removed Extra Spaceses Successfully!","success")
      
    }
  return (
    <div className={`text-${props.mode ==="dark"?"light":"dark"}`} >

    <div className='container' >
        <h2>{props.heading}</h2>
        <div className="mb-3">
        <textarea className="form-control my-3" id="mybox" rows="10" value={text} placeholder='Enter Text Hare ' onChange={onDate} style={{backgroundColor:props.mode ==='dark'?'gray':'white',color:props.mode ==='dark'?'white':'black'} }></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={uperCase}>Covert to UpperCase</button>
        <button className="btn btn-primary mx-1" onClick={lowerCase}>Covert to LowerCase</button>
        <button className="btn btn-primary mx-1" onClick={clear}>Clear the Data</button>
        <button className="btn btn-primary mx-1" onClick={handelCopy}>copy the Data</button>
        <button className="btn btn-primary mx-1" onClick={removeSpace}>Remove space in the Data</button>
    </div>
    <div className="container my-2">
      <h1>Your text Summery</h1>
      <p>{text.split(" ").length} word, {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} you read in Minutes</p>
    </div>
    <h3>Preview</h3>
    <p >{text}</p>
    </div>
  )
};

// function hendelChange(){
//     console.log("Uper Case was Clacked")
// }