const express = require("express");
const path = require("path");
const app = express();

app.use(express.static('css'));
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get("/palaute", (req, res) => {
    res.render("palaute", { lahetetty: false });
});

app.post("/palaute", (req, res) => {
    const { nimi, sahkoposti, palaute } = req.body;

    res.render("palaute", {
        lahetetty: true,
        nimi: nimi,
        sahkoposti: sahkoposti
    });
});

app.listen(3000, () => {
    console.log("Palvelin käynnissä osoitteessa http://localhost:3000");
});



///Sivusto http://localhost:3001/palaute