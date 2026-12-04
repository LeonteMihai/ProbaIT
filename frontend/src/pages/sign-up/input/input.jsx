import "./input.css"

export default function Inputul(props){
    const {text, image, setThing, type = "text"} = props

    const handleChange = (e)=> {
        setThing(e.target.value);
    }

    return(
        <div className="input-wrapper">
            <img src={image} alt="" />
            <input type={type} placeholder={text} onChange={handleChange} />

        </div>
    )
}