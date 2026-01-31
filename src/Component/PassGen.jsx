
import { useState , useCallback,useEffect} from "react"
import "./bg.css"


function PG(){

    const [len,setlen]=useState("8")
    const [numberall,setna]=useState(false);
    const [charall,setchar]=useState(false);
    const [password,setpass]=useState("n");


const generate=useCallback(()=>{
    let pass="";
    let comb="ABCDEFGHIJKLMNOPQRSTUVWYZabcdefghijklmnopqrstvwxyz";
    if(numberall)comb+="123456789"
    if(charall)comb+="/&%$#@!*<:;"
    for(let i=0;i<len;i++){
        const c=Math.floor(Math.random()*comb.length +1);
        pass+=comb.charAt(c);
    }
    setpass(pass);
    },[len,numberall,charall])

    useEffect(()=>{generate()},[len,numberall,charall])


    return(
        <div  className="all" >
            <div className="box">
                <div className="top">
                    <input type="text" value={password} disabled />
                    <button className="button" onClick={()=>{window.navigator.clipboard.writeText(password)}}>Copy</button>
                </div>
                <div className="bot">
                    <input type="range" name="length" 
                    min={4}
                    max={20}
                    value={len}
                    onChange={(e)=>{setlen(e.target.value)}}
                    />
                    <span>lenght({len})</span>
                    <input type="checkbox" name="Numbers" onChange={()=>{setna(prev=>!prev)}}/> Numbers
                    <input type="checkbox" name="Characters" onChange={()=>{setchar(prev=>!prev)}}/> Characters
                </div>
            </div>
        </div>
    )
}
export default PG
