# Vlog IT

Platforma de vloguri a departamentului de IT. Utilizatorii își fac cont, urcă vloguri video, dau like, comentează și se abonează la alți autori.

## Ce îți trebuie

- Node.js 22.9 sau mai nou
- o bază MongoDB, locală sau în cloud (de exemplu MongoDB Atlas)
- Postman, pentru datele demo și testele API (opțional)

## Pornire

1. Backend-ul, într-un terminal:

   ```powershell
   cd backend
   npm install
   Copy-Item .env.example .env
   npm run dev
   ```

   În `backend/.env` completezi `MONGODB_URI` cu adresa bazei (pentru MongoDB local: `mongodb://127.0.0.1:27017/probait`) și `JWT_SECRET` cu un șir lung, aleator. Serverul pornește pe portul 2011.

2. Frontend-ul, în alt terminal:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

   Deschizi http://localhost:5173.

3. Datele demo (opțional): rulezi colecția `postman/vlog-it.seed.postman_collection.json`, cum scrie în `postman/README.md`. Apoi te loghezi cu `demo@vlogit.test`, parola `Demo12345`.

## Ce poate face aplicația

- Cont: înregistrare, login și logout. Din Profil schimbi numele, telefonul, emailul și poza de profil (click pe cerc).
- Search: lista tuturor vlogurilor, căutare după titlu sau tag și butonul Filters pentru un singur tag. În dreapta, Most liked arată primele 5 vloguri după like-uri. Pe telefon, listele devin carusele cu săgeți.
- Vlog: click pe un card deschide vlogul, cu video, like (țestoasa), vizualizări, taguri, descriere, comentarii și butonul Subscribe pentru autor.
- Profil: Create Post urcă un video cu titlu, descriere și taguri separate prin virgulă. My Vlogs arată vlogurile tale, iar cele trei puncte de pe un card deschid detaliile și Delete video.
- Like-ul, comentariul și abonarea cer cont. Vizitatorii pot doar să vadă și să caute.
- Forgot password: emailul de resetare nu se trimite; funcția este dezactivată.
