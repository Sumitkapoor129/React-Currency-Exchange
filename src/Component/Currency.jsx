import { useEffect, useState } from "react";
import Box from "./Box"
import "./curr.css"


function Currency(){
    const [convertfrom,cf]=useState("usd");
    const [convertto,ct]=useState("inr");
    const[result,calcrate]=useState(0);
    const [fresult,caf]=useState(0);
    const [ival,ivs]=useState(" ");
    const url=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${convertfrom.toLowerCase()}.json`

    const [currencies,setcurr]=useState([]);

async function convert() {
  const res = await fetch(url);
  const data = await res.json();
  const arr=(Array.from(Object.keys(data[convertfrom.toLowerCase()])) );
  arr.push(convertfrom.toLowerCase());
  setcurr(arr);
  
  
  const rate = data[convertfrom.toLowerCase()][convertto.toLowerCase()];
  caf(ival*rate);
} 


useEffect(()=>{   
    convert()
},[convertfrom,convertto])



const swap=()=>{
    ct(convertfrom);
    cf(convertto);  
}   
    return(
        <div className="main_container">
            <Box head="From" default={convertfrom} convertt={cf} reset={ivs} v={ival} curr={currencies} />


            <div className="swap"><button className="b swap" onClick={swap}>Swap</button></div>


            <Box head="To" default={convertto} close={true} convertt={ct} reset={caf} v={fresult} curr={currencies} />


            <div className="convert" onClick={convert} ><button className="b convert">Convert</button></div>
        </div>
    )
}
export default Currency
