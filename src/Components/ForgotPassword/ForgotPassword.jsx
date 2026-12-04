
import {sendPasswordResetEmail} from "firebase/auth"
import {useState} from "react"
import "./ForgotPassword.css"

function ForgotPassword(){
    const[email,setEmail]=useState("")
    const[message,setMessage]=useState("")


const emailPattern=/[a-zA-Z0-9]+@[a-z]+\.[a-z]+/
function handlePasswordRequestReset(e){
    e.preventDefault()

    if(emailPattern.test(email)){
        sendPasswordResetEmail(auth,email).then((result)=>{
            if(result){
                setMessage("Password reset email sent. Please check your email inbox now.")
            }
            else{
                setMessage("There was an error. Please try again")
            }
        })
    }
    else{
        setMessage("Please enter a valid email.")
    }

}
    return(
        <section className="forgotpassword">
            <h2>Reset Password request</h2>
            <p>Once your password request email is sent successfully to firebase, a link to reset your password will be sent to your email inbox. Please follow the prompts to enable you reset your password successfully. Cheers!</p>
            <form>
                <h3 className="message">{message}</h3>
                <input type="text" placeholder="Enter your email address" onChange={(e)=>{setEmail(e.target.value)}} autoComplete="off"/><br />
                <button onClick={handlePasswordRequestReset}>Reset password request</button>
            </form>
        </section>
    )
}

export default ForgotPassword