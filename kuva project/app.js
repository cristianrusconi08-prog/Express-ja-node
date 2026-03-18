const express = require("express");
const app = express();
const PORT = 3000;

// Staattinen kansio
app.use("/images", express.static(__dirname + "/images"));

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="fi">
    <head>
      <meta charset="UTF-8">
      <title>Kuvagalleria</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          text-align: center;
        }
        .gallery {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          max-width: 800px;
          margin: 0 auto;
        }
        img {
          width: 100%;
          height: auto;
          border-radius: 8px;
        }
      </style>
    </head>
    <body>
      <h1>Kuvagalleria</h1>
      <div class="gallery">
        <img src="/images/abstrakti.jpg" alt="Kuva 1">
        <img src="/images/avaruus.jpg" alt="Kuva 2">
        <img src="/images/kukka.jpg" alt="Kuva 3">
        <img src="/images/talvi.jpg" alt="Kuva 4">
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
});