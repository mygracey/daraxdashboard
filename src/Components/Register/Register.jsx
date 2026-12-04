
import {FaRightFromBracket} from "react-icons/fa6"
import {Link,useNavigate} from "react-router-dom"
import daraxlogo from "../../assets/daraxlogo.png"
import {createUserWithEmailAndPassword} from "firebase/auth"
import {auth,db} from "../FirebaseConfig.js"
import {updateProfile} from "firebase/auth"
import {push,ref,set} from "firebase/database"
import {useState} from "react"

import "./Register.css"

function Register(){

const navigate=useNavigate()

const[username,setUsername] = useState("")
const[email,setEmail] = useState("")
const[level,setLevel] = useState("")
const[session,setSession] = useState("")
const[password,setPassword] = useState("")
const[cpassword,setCpassword] = useState("")
const[message,setMessage] = useState("")
const[success,setSuccess] = useState(false)

const emailPattern=/[a-zA-Z0-9]+@[a-z]+\.[a-z]+/

async function handleRegister(e){


    e.preventDefault()

    if(username=="" || email=="" || level=="" || session=="" || password=="" || cpassword==""){
        setMessage("Please fill in all fields.")
    }
    else if(password.length > 12){
        setMessage("Your password is too long")
    }
    else if(password.length < 6){
        setMessage("Your password is too short")
    }
    else if(emailPattern.test(email) && password.length == cpassword.length){
        
        const currentUser=await createUserWithEmailAndPassword(auth,email,password)
        const user=currentUser.user
        console.log(user)

        await updateProfile(user,{
            displayName:username
        })

        // console.log("we have an update")
        // console.log(user)

       const currentuser=auth.currentUser.uid 
       console.log(currentuser)

       const daraxDbRef=ref(db,`daraxdb/${currentuser}/studentfile`) 
       const daraxDbPushed=push(daraxDbRef)

       const setDaraxDbRef=set(daraxDbPushed,{
            name:username,
            email:email,
            level:level,
            session:session
       })
       
       setMessage("Hi " + username + " profile creation successful! Login now...")
       setTimeout(()=>{
        navigate("/login")
       },4000)





    }
    else{
       setMessage("Registration failed.")
    }

}

    return(
        <section className="register">

            <Link to="/"><img src={daraxlogo} width="100" className="daraxlogo"/></Link>

            <h2>Register page</h2>
            <p>Sign up now to access your dashbaord.</p>

            <form>
                <h3 className="message">{message}</h3>
                <input type="text" placeholder="Enter your full name eg John Doe" onChange={(e)=>{setUsername(e.target.value)}} autoComplete="off"/><br />
                <input type="text" placeholder="Enter your email" onChange={(e)=>{setEmail(e.target.value)}} autoComplete="off"/><br />
                <input type="text" placeholder="Enter your class eg SS2" onChange={(e)=>{setLevel(e.target.value)}} autoComplete="off"/><br />
                <input type="text" placeholder="School session eg 2026/2027" onChange={(e)=>{setSession(e.target.value)}} autoComplete="off"/><br />
                <input type="password" placeholder="Create your password" onChange={(e)=>{setPassword(e.target.value)}}/><br />
                <input type="password" placeholder="Confirm your password" onChange={(e)=>{setCpassword(e.target.value)}}/><br />
                

                <button onClick={handleRegister}>Create my account</button>
                <p className="small-form-info">Already have an account? <Link to="/login" className="small-link">Sign in</Link></p>
            </form>
        </section>
    )
}
export default Register