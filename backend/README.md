# Backend ProbaIT

Acest document explică backend-ul proiectului și legătura lui cu site-ul, pentru persoane aflate la început cu React și JavaScript.

> **Notă despre limbaje:** frontend-ul folosește React, o bibliotecă JavaScript. Backend-ul folosește tot JavaScript, rulat pe Node.js, împreună cu Express și Mongoose. Java și JavaScript sunt limbaje diferite; acest proiect nu are un backend Java.

## 1. Cum funcționează site-ul

Aplicația este împărțită în două părți:

- **Frontend-ul** din `frontend/` afișează paginile și primește acțiunile utilizatorului. React construiește interfața din componente, iar React Router schimbă pagina fără să reîncarce întregul site.
- **Backend-ul** din `backend/` primește cereri HTTP de la frontend, validează datele și citește sau scrie utilizatori în MongoDB.
- **MongoDB** este baza de date. Mongoose ajută codul JavaScript să descrie forma documentelor și să execute interogări.

Fluxul de autentificare este:

1. Utilizatorul introduce e-mailul și parola în pagina Sign In.
2. Componenta React trimite o cerere `POST` la `http://localhost:2011/user-login`, cu datele în format JSON.
3. Express găsește ruta `/user-login`. Codul normalizează e-mailul și caută utilizatorul în MongoDB.
4. Dacă datele corespund, backend-ul generează un identificator de sesiune. Frontend-ul îl păstrează în `sessionStorage` și navighează la `/home-logat`.
5. Butonul Logout trimite identificatorul la `POST /user-logout`. Backend-ul elimină sesiunea, iar frontend-ul navighează la `/home-nelogat`.

## 2. Structura backend-ului

- `server.js` configurează Express, conexiunea MongoDB, modelul utilizatorului și rutele HTTP.
- `package.json` definește dependențele și comenzile npm.
- `package-lock.json` fixează versiunile exacte ale dependențelor.
- `.env.example` arată ce variabilă de mediu este necesară. Copiază-l în `.env` și completează datele tale de conectare.
- `.gitignore` exclude fișierul `.env`, ca URI-ul bazei de date să nu fie adăugat accidental în Git.

## 3. Instalare și pornire

Ai nevoie de Node.js 20.12 sau mai nou și de acces la o bază MongoDB.

Într-un terminal, din folderul backend:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Editează `backend/.env` și înlocuiește valoarea exemplu cu URI-ul MongoDB real:

```text
MONGODB_URI=mongodb+srv://utilizator:parola@cluster/numele-bazei
```

Serverul caută `backend/.env` lângă `server.js`, indiferent din ce folder este pornită comanda. Valoarea exemplu din `.env.example` nu este un URI funcțional; trebuie înlocuită cu URI-ul bazei tale.

Pornește serverul:

```powershell
npm test
```

Serverul ascultă pe portul `2011`. Lasă terminalul deschis cât timp folosești aplicația. Dacă MongoDB nu este disponibil sau URI-ul este greșit, verifică mesajul din terminal.

Nu adăuga niciodată `.env` în Git și nu publica URI-ul bazei de date. Dacă datele au fost deja publicate, rotește parola utilizatorului MongoDB și actualizează `.env` cu noile date.

## 4. Rutele HTTP

| Metodă și rută | Scop | Răspunsuri importante |
| --- | --- | --- |
| `POST /user-post` | Creează un utilizator din `nume`, `parola`, `email` și `telefon`. E-mailul este eliminat de spații și transformat în litere mici. | `200` la succes, `500` la eroare de server |
| `POST /user-login` | Primește `email` și `parola`, caută o potrivire în MongoDB și creează o sesiune temporară la succes. | `200` cu `nume` și `sessionId`, `400` pentru date lipsă, `401` pentru date de autentificare incorecte |
| `POST /user-logout` | Primește `{ "sessionId": "..." }` și șterge sesiunea activă. | `200` la logout, `400` dacă identificatorul lipsește |

O cerere HTTP `POST` trimite date către server. `Content-Type: application/json` indică faptul că datele din corpul cererii sunt JSON. Codurile `2xx` indică succes, `4xx` o problemă cu cererea sau autentificarea, iar `5xx` o eroare pe server.

## 5. Concepte JavaScript folosite

- **Variabile:** `const` declară o referință care nu va fi reasignată; `let` este folosit când valoarea trebuie reasignată.
- **Obiecte:** datele utilizatorului sunt grupate în obiecte, de exemplu `{ email, parola }`.
- **Funcții asincrone:** `async` și `await` fac mai ușor de citit operațiile care așteaptă MongoDB sau o cerere de rețea.
- **Erori:** `try/catch` permite backend-ului să trimită un răspuns de eroare în loc să lase cererea să eșueze fără răspuns.
- **Module:** `import` reutilizează biblioteci și cod din alte fișiere. Proiectul folosește module ES deoarece `package.json` conține `"type": "module"`.
- **JSON:** format text comun folosit pentru schimbul de date între React și Express.

## 6. Concepte React relevante

React construiește interfața din componente. `SignIn.jsx` este o componentă; `useState` păstrează valorile câmpurilor și mesajele de eroare între randări. La autentificare, componenta trimite cererea `fetch` către backend. React Router gestionează adresele precum `/login`, `/home-logat` și `/home-nelogat`.

Backend-ul nu afișează pagini React și nu execută Java. El oferă date și operații prin rute HTTP; frontend-ul decide ce pagină afișează în funcție de răspuns.

## 7. Limitări importante pentru dezvoltare

- Sesiunile sunt păstrate într-un `Map` din memoria procesului Node.js. Ele dispar când serverul se oprește sau repornește și nu sunt partajate între mai multe instanțe de backend. Pentru producție trebuie folosit un mecanism de sesiune persistent și protejat.
- Pagina `/home-logat` este protejată de starea frontend-ului, dar rutele API nu au încă middleware care să verifice sesiunea. Așadar, această implementare este un pas de dezvoltare, nu o protecție completă pentru o aplicație publică.
- Schema actuală compară parola direct cu valoarea din baza de date. Pentru utilizare reală, parolele trebuie stocate cu un algoritm de hash dedicat, nu în clar.
- `Search` și `Profil` sunt momentan doar elemente vizuale; funcționalitatea lor nu este implementată.
