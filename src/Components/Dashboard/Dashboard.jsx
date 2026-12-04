import Navbar from "../Navbar/Navbar"
import smiley from "../../assets/smiling-emoji-removebg.png"
import {FaBookOpen,FaCalendar,FaFolderOpen,FaNoteSticky,FaCircleArrowRight,FaEnvelope,FaUser,FaTableColumns,FaRightFromBracket,FaLaptop,FaFileContract} from "react-icons/fa6"
import {FaVolumeUp,FaFolder} from "react-icons/fa"
import {Link,useNavigate} from "react-router-dom";
import daraxlogo from "../../assets/daraxlogo.png"
import {useState,useEffect} from "react"
import {db,auth} from "../FirebaseConfig.js"
import {onAuthStateChanged,signOut} from "firebase/auth"
import {onValue,ref} from "firebase/database"

import "./Dashboard.css"

function Dashboard(){
const navigate=useNavigate()
const[studentName,setStudentName]=useState("")
const[students,setStudents]=useState({})





useEffect(()=>{

const unsubscribed=onAuthStateChanged(auth,(currentUser)=>{
    if(currentUser){
        setStudentName(currentUser.displayName)
    }
    else{
        navigate("/login")
    }
})    
return ()=>unsubscribed()
},[])



useEffect(()=>{
    const unsubscribed = onAuthStateChanged(auth,(studentUser)=>{
        if(studentUser){
            console.log(studentUser.uid)

            const studentRefDb=ref(db,`daraxdb/${studentUser.uid}/studentfile`)

            onValue(studentRefDb,(snapshot)=>{
                const data = snapshot.val()

                if(data){
                    setStudents(data)
                }
                else{
                    setStudents({})
                }
            })

        }
        else{
            console.log("no one is logged in")
        }
    })
    return ()=>unsubscribed()
},[])


function handleLogout(){
    signOut(auth)
    navigate("/")
}



    return(
        <section className="dashboard">

          <div className="sidebar">
            
            <ul>
                <img src={daraxlogo} width="100" className="daraxlogo"/>

                <li>
                    <p>Dashboard</p>
                    <Link to="#" className="list"><FaTableColumns className="sidebar-icon"/></Link>
                </li>
               
                <li>
                    <p>Head Teacher</p>
                    <Link to="#" className="list"><FaEnvelope className="sidebar-icon"/></Link>
                </li>

                <li>
                    <p>Lessons</p>
                    <Link to="#" className="list"><FaLaptop className="sidebar-icon"/></Link>
                </li>

                <li>
                    <p>Notes</p>
                    <Link to="#" className="list"><FaNoteSticky className="sidebar-icon"/></Link>    
                </li> 

                <li>
                    <p>Announcement</p>
                    <Link to="#" className="list"><FaVolumeUp className="sidebar-icon"/></Link>
                </li>

                <li>
                    <p>Reports</p>
                    <Link to="#" className="list"><FaFileContract className="sidebar-icon"/></Link>
                </li>

                <li>
                    <p>Assignments</p>
                    <Link to="#" className="list"><FaFolder className="sidebar-icon"/></Link>
                </li>

                <li>
                    <p>Logout</p>
                    <Link to="#" className="list" onClick={handleLogout}><FaRightFromBracket className="sidebar-icon"/></Link>
                </li>

            </ul>

          </div>
          <Navbar/>
          <div className="main-area">
            
            <div className="banner">
                <div className="welcome-text">
                    <h1>Welcome back <span className="studentName">{studentName}!</span></h1>
                    <p>A new term has arrived, and its time you buckled your seat belt
                        and prepare a good strategy for studying so that you can pass your exams in flying colors.
                    </p>
                    <img src={smiley} className="smiley-icon"/>
                </div>
                <div className="user-profile">
                    <h3>Students Profile</h3>
                    {/* <ul>
                        <li>Student's name</li>
                        <li>email</li>
                        <li>class</li>
                        <li>Session</li>
                        
                    </ul> */}

                    {Object.entries(students).map(([id,student])=>{
                        return(
                            <ul key={id}>
                                <li>{student.name}</li>
                                <li>{student.email}</li>
                                <li>{student.level}</li>
                                <li>{student.session}</li>
                            </ul>
                        )
                    })}
                </div>
            </div>

            <div className="information-box">
                <div className="left-card-wrapper">

                    <div className="card card1">
                        <div className="icon">
                            <FaBookOpen className="dash-icon"/>
                            <FaCircleArrowRight className="dash-icon2 circle-icon1"/>
                        </div>
                        <div className="text">
                            <h3 className="text1">My Course</h3>
                        </div>
                    </div>

                    <div className="card card2">
                        <div className="icon">
                            <FaCalendar className="dash-icon"/>
                            <FaCircleArrowRight className="dash-icon2 circle-icon2"/>
                        </div>
                        <div className="text">
                            <h3 className="text2">My Schedule</h3>
                        </div>
                    </div>

                    <div className="card card3">
                        <div className="icon">
                            <FaFolderOpen className="dash-icon"/>
                            <FaCircleArrowRight className="dash-icon2 circle-icon3"/>
                        </div>
                        <div className="text">
                            <h3 className="text3">Assignments</h3>
                        </div>
                    </div>

                    <div className="card card4">
                        <div className="icon">
                            <FaNoteSticky className="dash-icon"/>
                            <FaCircleArrowRight className="dash-icon2 circle-icon4"/>
                        </div>
                        <div className="text">
                            <h3 className="text4">Reports</h3>
                        </div>
                    </div>

                </div>
                <div className="right-card-wrapper">
                    <h3>Strive for Excellence this Term!</h3>
                </div>
            </div>
            
            
        </div>           

        </section>
    )
}

export default Dashboard