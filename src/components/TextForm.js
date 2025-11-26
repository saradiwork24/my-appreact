import React,{useState} from 'react'



export default function TextForm(props) {
    const handleClick=()=>{
        console.log("click the button"+text);
        let newText= text.toUpperCase();
        setText(newText)
    }
    const handleOnChange=(event)=>{
         console.log("On change");
         setText(event.target.value);
    }
    const [text, setText] = useState("");
  return (
    <>
    <div className='container bg-primary'>
        <h3 >{props.heading}-{text}</h3>
        <div className="form-floating mb-10">
            <label for="textbox"></label>
            <textarea className="form-control" value={text}  id="textbox" rows="8" onChange={handleOnChange}></textarea>
            
        </div>
        <button className="btn btn-primary mt-2" onClick={handleClick}>Convert to upper Case</button>
    </div>
    <div className="container bg-success my-4">
        <h1>It is a summary of enter text length: {text.length} and word counts: {text.split(" ").length}</h1>
    </div>
    </>
  )
}
