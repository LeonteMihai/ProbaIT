import "./SignUp.css"
import Inputul from "./input/input.jsx"

import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import testosul from "../../assets/testosul.png"
import { useState } from "react"



export default function SignUpPage() {
    const [remembername, setRememberName] = useState('');
    const [rememberphone, setRememberPhone] = useState('');
    const [rememberemail, setRememberEmail] = useState('');
    const [rememberpassword, setRememberPassword] = useState('');
    const [rememberconfirmpassword, setRememberConfirmPassword] = useState('');

    const server = 'http://localhost:2011'
    async function handleSignUp(nume,parola,email,telefon) {

        const requestBody={
            nume: nume,
            parola: parola,
            email: email,
            telefon: telefon
        }

        const fetchul = await fetch(server + '/user-post',{
            method: 'POST',
            headers:{'content-type': 'application/json'},
            body: JSON.stringify(requestBody)
        })

        console.log(fetchul);
        
    }

    return (
    
    <div className="signup-layout">
        <div className="testosul">
                <img src = {testosul}></img>
        </div>
        
        <div className="signup-container">
            <div className="title-wrapper">
                <p>
                    Pregatit sa devii influencer IT?
                </p>
            </div>
            <div className="inputs-wrapper">

                <Inputul text={'Full name'} image={nameImage} setThing={setRememberName}/>
                <Inputul text="Telephone" image={phoneImage} setThing={setRememberPhone}/>
                <Inputul text="E-mail" image={mailImage} setThing={setRememberEmail}/>
                <Inputul text="Password" image={lockImage} setThing={setRememberPassword}/>
                <Inputul text="Confirm Password" image={lockImage} setThing={setRememberConfirmPassword} />

            </div>
            <div className="button-wrapper">
                <button onClick={()=>{
                    handleSignUp(remembername,rememberphone,
                        rememberemail,rememberpassword,
                        rememberconfirmpassword
                    )
                    console.log(remembername,">>>>",rememberphone,
                        ">>>>",rememberemail,">>>>",
                        rememberpassword,">>>>",
                        rememberconfirmpassword
                    )
                }}>
                    Sign Up
                </button>
            </div>
        </div>
        <div className="signup-spacer" aria-hidden="true"></div>
    </div>
        
        

    )
}