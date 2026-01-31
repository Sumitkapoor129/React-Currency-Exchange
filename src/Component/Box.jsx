import { useState } from "react"
import "./box.css"

function Box(props){
    const data={INR:82.3,USD:1,EUR:0.84}
    
    const changeval=(e)=>{
      props.reset(e.target.value);
    }
  
    const handelCurr=(e)=>{ 
        props.convert(e.target.value)
        props.cr();
    }
    return(
<div className="input-box">
  <div className="field">
    <label>{props.head}</label>
    <input type="number" value={props.v} placeholder={"0"} onChange={changeval} disabled={props.close} />
  </div>

  <div className="field select-field">
    <label>Currency Type</label>
    <select value={props.default} onChange={handelCurr}>
      <option>USD</option>
      <option>INR</option>
      <option>EUR</option>  
    </select>
  </div>
</div>

    )
}
export default Box
