import "./SignUp.css"
import Inputul from "./input/input.jsx"

import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

export default function SignUpPage() {
    return (
        
            <div className="signup-container">
                <div className="title-wrapper">
                    <p>
                        Pregatit sa devii influencer IT?
                    </p>
                </div>
                <div className="inputs-wrapper">

                    <Inputul text={'Full name'} image={nameImage} />
                    <Inputul text="Telephone" image={phoneImage} />
                    <Inputul text="E-mail" image={mailImage} />
                    <Inputul text="Password" image={lockImage} />
                    <Inputul text="Confirm Password" image={lockImage} />

                </div>
            </div>
       
    )
}