
import {Link,useNavigate} from "react-router-dom"
import daraxlogo from "../../assets/daraxlogo.png"
import {auth} from "../FirebaseConfig.js"
import {signInWithEmailAndPassword,onAuthStateChanged} from "firebase/auth";
import {useState,useEffect} from "react";
import "./Login.css"
function Login(){

const navigate=useNavigate()
const[email,setEmail]=useState("")
const[password,setPassword]=useState("")
const[message,setMessage]=useState("")




useEffect(()=>{
    const unsubscribed=onAuthStateChanged(auth,(currentUser)=>{
        if(currentUser){
            setMessage("Welcome " + currentUser.displayName + " you may login now.")
        }
        else{
            console.log("nothing")
        }
    })
    return ()=>unsubscribed()
},[])

const emailPattern=/[a-zA-Z0-9]+@[a-z]+\.[a-z]+/
function handleLogin(e){
    e.preventDefault()

    if(email=="" || password==""){
        setMessage("Please enter your email and password.")
    }
    else if(emailPattern.test(email)){
        signInWithEmailAndPassword(auth,email,password).then((user)=>{
            if(user){
                setMessage("Login successful!")
                setTimeout(()=>{
                    navigate("/dashboard")
                },4000)
            }
            else{
                setMessage("Sorry, your login request failed.")
            }
        })
    }

}

    return(
        <section className="login">
            <Link to="/"><img src={daraxlogo} width="100" className="daraxlogo"/></Link>
            <h2>Login page</h2>
            <p>Sign in now to access your dashbaord.</p>

            <form>
                <h3 className="message">{message}</h3>
                <input type="text" placeholder="Enter your email" onChange={(e)=>{setEmail(e.target.value)}} autoComplete="off"/><br />
                <input type="password" placeholder="Create your password" onChange={(e)=>{setPassword(e.target.value)}}/><br />
                <Link to="/resetpassword" className="forgot-password">Forgot password?</Link>
                <button onClick={handleLogin}>Login</button>
                <p className="small-form-info">New to Darax Dashboard? <Link to="/" className="small-link">Sign up</Link></p>
            </form>
        </section>
    )
}
export default Login