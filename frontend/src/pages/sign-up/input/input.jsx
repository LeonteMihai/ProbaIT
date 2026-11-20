import "./input.css"

export default function Inputul(props){
    const {text, image} = props
    return(
        <div className="input-wrapper">
            <img src={image} />
            <input type="text" placeholder={text}>

            </input>

        </div>
    )
}