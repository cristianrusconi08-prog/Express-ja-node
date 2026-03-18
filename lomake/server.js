const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));

app.get("/palaute", (req, res) => {
  res.type("html").send(`
<!doctype html>
<html lang="fi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Palaute</title>
</head>
<body>
  <h1>Palaute</h1>

  <form method="POST" action="/palaute">
    <div>
      <label for="nimi">Nimi</label><br />
      <input type="text" id="nimi" name="nimi" required />
    </div>

    <div style="margin-top: 10px;">
      <label for="sahkoposti">Sähköposti</label><br />
      <input type="email" id="sahkoposti" name="sahkoposti" required />
    </div>

    <div style="margin-top: 10px;">
      <label for="palaute">Palaute</label><br />
      <textarea id="palaute" name="palaute" rows="6" cols="50" required></textarea>
    </div>

    <div style="margin-top: 10px;">
      <button type="submit">Lähetä</button>
    </div>
  </form>
</body>
</html>
  `);
});

app.post("/palaute", (req, res) => {
  const nimi = req.body.nimi ?? "";
  const sahkoposti = req.body.sahkoposti ?? "";

  res.type("text").send(
    `Kiitos palautteestasi, ${nimi}! Otamme sinuun tarvittaessa yhteyttä sähköpostitse osoitteeseen ${sahkoposti}.`
  );
});

app.listen(PORT, () => {
  console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
});
