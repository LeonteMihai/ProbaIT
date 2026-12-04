import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import { randomUUID } from "node:crypto"
import { existsSync } from "node:fs"
import { loadEnvFile } from "node:process"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const app = express();
const PORT = 2011;

app.use(cors())
app.use(express.json())

const backendDirectory = dirname(fileURLToPath(import.meta.url))
const envPath = resolve(backendDirectory, ".env")

if (existsSync(envPath)) {
    loadEnvFile(envPath)
}

const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
    throw new Error(`Lipsește MONGODB_URI. Creează ${envPath} pornind de la backend/.env.example și setează URI-ul MongoDB real.`)
}

mongoose.connect(mongoUri).then(()=>{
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
const activeSessions = new Map()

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

        const sessionId = randomUUID()
        activeSessions.set(sessionId, user._id.toString())

        res.status(200).json({
            message: "Autentificare reusita",
            nume: user.nume,
            sessionId
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Eroare la autentificare" });
    }
})

app.post("/user-logout", (req, res) => {
    const { sessionId } = req.body

    if (!sessionId || typeof sessionId !== "string") {
        return res.status(400).json({ message: "Sesiune invalida" })
    }

    activeSessions.delete(sessionId)
    res.status(200).json({ message: "Deconectare reusita" })
})

app.listen(PORT, ()=>
{
    console.log("test");
})