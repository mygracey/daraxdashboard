import sadEmojiFace from "../../assets/sademoji-removedbg.png";
import {Link} from "react-router-dom";

import "./Error.css"
function Error(){
    return(
        <section className="error">

                <div className="error-container">
                    <h3>Oh! That was not supposed to happen.<img src={sadEmojiFace} width="50"/></h3>
                    <p>If it did, its probably because the page your are looking for does not exist on this site.</p>
                        <Link to="/" className="btn-return-home">Return home</Link>
                </div>

        </section>
    )
}

export default Error