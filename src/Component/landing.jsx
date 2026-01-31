import { useState } from "react";
import "./landing.css"


function Landing(props){
    const emailValidation=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const strongPassValidator=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const SignupFields={Username:"text",Email :"email",Password :"password",ConfirmPassword:"password"} 

    const  LoginFields={Email:"email",Password:"password"}
    
    const [isLogin, setIsLogin] = useState(true);

    const button=isLogin?"Login":"SignUp"

    const fields = isLogin ? LoginFields : SignupFields;

    const message = isLogin? "Not Registered Yet?": "Already Registered?";

    const option = isLogin ? "Sign Up" : "Log In";

    const [warning,setwarning]=useState("")

    const [formdata,setdata]=useState({});

const handleChange=(e)=>{
    const { name, value } = e.target;
    setdata(prev => ({...prev,[name]: value}));
}
const formChange = () => {
setIsLogin(prev => !prev);
};
const validateLogin=(e)=>{
    console.log("vl");
    console.log(formdata);
    if(!strongPassValidator.test(formdata.Password)){
        setwarning("Weak Password")
        setTimeout(()=>{setwarning("")},1000)
    }   
    if(!emailValidation.test(formdata.Email)){
        setwarning("Invalid Email")
        setTimeout(()=>{setwarning("")},1000)
    }   
}
const validateSignup=(e)=>{
    console.log("vs");
}

return (
    <>
    <div className="container">
        <div className="heading">
            <h1>{button}</h1>
        </div>
        {Object.entries(fields).map(([n,type])=>(
        <label className="input_field"><div className="name">{n}</div><input type={type} key={n} onChange={handleChange} name={n}/></label>
        
        ))}
        <div>{warning}</div>
        <button className="btn" onClick={isLogin ?validateLogin:validateSignup}>{button}</button><br></br>
        <div className="change">{message}<span onClick={formChange}>{option}</span></div>
    </div>
    </>
    )
}
export default Landing
