import {FaBookOpen,FaCalendar,FaFolderOpen,FaNoteSticky,FaCircleArrowRight,FaEnvelope,FaUser,FaTableColumns,FaRightFromBracket,FaLaptop,FaFileContract} from "react-icons/fa6"
import {FaVolumeUp,FaFolder} from "react-icons/fa"
import {FaBars,FaTimes} from "react-icons/fa"
import {Link} from "react-router-dom";
import {useState} from "react";

import "./Navbar.css"
function Navbar(){
    
function handleOpenMenu(){

    const mobileNav = document.querySelector('.mobile-nav')
    const open = document.querySelector('.open')
    const close = document.querySelector('.close')

    mobileNav.style.right="0"
    open.style.display="none"
    close.style.display="block"

}



function handleCloseMenu(){
    const mobileNav = document.querySelector('.mobile-nav')
    const open = document.querySelector('.open')
    const close = document.querySelector('.close')

    mobileNav.style.right="-100%"
    open.style.display="block"
    close.style.display="none"

}


    return(
        <section className="navbar container">
            <div className="logo">
                 <h4>DaraxAcademy</h4>
            </div>
             
            <ul className="desktop-nav">
               <li className="envelope-number">
                
                    
                     <FaEnvelope className="nav-icon"/>
                     <span className="number">3</span>
                
                   
               </li>
               
            </ul>

            <FaBars className="open" onClick={handleOpenMenu}/>
            <FaTimes className="close" onClick={handleCloseMenu}/>



            <ul className="mobile-nav">

                
                <div className="mobile-list">
                    <Link to="#" className="list">Dashboard</Link>
                    
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Head Teacher</Link>
                  
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Lessons</Link>
                       
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Notes</Link>
                   
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Announcements</Link>
                   
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Reports</Link>
                    
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Assignments</Link>
                   
                </div>
                <div className="mobile-list">
                    <Link to="#" className="list">Logout</Link>
                 
                </div>
            </ul>
        </section>
    )
}

export default Navbar