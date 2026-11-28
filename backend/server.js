import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();
const PORT = 2011;

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://mihaiovidiuleonte16_db_user:Wl1oABpS0NxYxSBU@probait.mgqirla.mongodb.net/").then(()=>{
    console.log("yoyoyo");
}).catch((e) =>{
    console.log(e);
});

const userSchema = new mongoose.Schema({
    nume: String,
    parola: String,
    email: String,
    telefon: String
})

const userModel = new mongoose.model('users', userSchema);

app.post("/user-post", (req,res)=>{
    userModel.create({
        nume: req.body.name,
        parola: req.body.parola,
        email: req.body.email,
        telefon: req.body.telefon
    });

    res.status(200).send()

})

app.listen(PORT, ()=>
{
    console.log("test");
})