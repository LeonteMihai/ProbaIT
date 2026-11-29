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

app.post("/user-post", async (req,res)=>{
    try {
        await userModel.create({
            nume: req.body.nume,
            parola: req.body.parola,
            email: req.body.email?.trim().toLowerCase(),
            telefon: req.body.telefon
        });

        res.status(200).send()
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Eroare la crearea utilizatorului" });
    }
})

app.post("/user-login", async (req,res)=>{
    try {
        const email = req.body.email?.trim().toLowerCase();
        const parola = req.body.parola;

        if (!email || !parola) {
            return res.status(400).json({ message: "E-mail sau parola gresita" });
        }

        const user = await userModel.findOne({
            email: email,
            parola: parola
        });

        if (!user) {
            return res.status(401).json({ message: "E-mail sau parola gresita" });
        }

        res.status(200).json({
            message: "Autentificare reusita",
            nume: user.nume
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Eroare la autentificare" });
    }
})

app.listen(PORT, ()=>
{
    console.log("test");
})