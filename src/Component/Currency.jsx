import { useState } from "react";
import Box from "./Box"
import "./curr.css"


function Currency(){
    const [convertfrom,cf]=useState("USD");
    const [convertto,ct]=useState("INR");
    const[result,calcrate]=useState(0);
    const [fresult,caf]=useState(0);
    const [ival,ivs]=useState(" ");
    const url=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${convertfrom.toLowerCase()}.json`
    
async function convert() {
  const res = await fetch(url);
  const data = await res.json();

  const rate = data[convertfrom.toLowerCase()][convertto.toLowerCase()];
  caf(ival*rate);
  
}
    const swap=()=>{
        ct(convertfrom);
        cf(convertto);
        resetboth();    
        
    }   
    
    const resetboth=()=>{
        caf(0);
        ivs(" ");
        calcrate(0);
    }   
    return(
        <div className="main_container">
            <Box head="From" default={convertfrom} convert={cf} from={convertfrom} to={convertto} reset={ivs} v={ival} cr={resetboth}/>


            <div className="swap"><button className="b swap" onClick={swap}>Swap</button></div>


            <Box head="To" default={convertto} cr={resetboth} close={true} convert={ct} reset={caf} v={fresult}/>


            <div className="convert" onClick={convert} ><button className="b convert">Convert</button></div>
        </div>
    )
}
export default Currency
