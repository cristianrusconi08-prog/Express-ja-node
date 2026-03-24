const express = require("express");
const app = express();
const PORT = 3000;


let isMachineOn = false;


function makeCoffee(isMachineOn) {
    return new Promise((resolve, reject) => {
        console.log("Starting the coffee machine...");

        setTimeout(() => {
            if (isMachineOn) {
                resolve("☕ Coffee is ready!");
            } else {
                reject("🚫 Coffee machine is off. Please turn it on.");
            }
        }, 2000);
    });
}


app.get("/set/on", (req, res) => {
    isMachineOn = true;
    res.send("✅ Coffee machine is now ON");
});


app.get("/set/off", (req, res) => {
    isMachineOn = false;
    res.send("🛑 Coffee machine is now OFF");
});


app.get("/switch", (req, res) => {
    isMachineOn = !isMachineOn;
    res.send(`🔁 Coffee machine switched ${isMachineOn ? "ON" : "OFF"}`);
});


app.get("/coffee", (req, res) => {
    makeCoffee(isMachineOn)
        .then((result) => {
            res.send(result);
        })
        .catch((error) => {
            res.status(400).send(error);
        });
});


app.get("/status", (req, res) => {
    res.send({
        machineOn: isMachineOn
    });
});

app.get("/coffee", async (req, res) => {
    try {
        const result = await makeCoffee(isMachineOn);
        res.send(result);
    } catch (error) {
        res.status(400).send(error);
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

// http://localhost:3000/set/on
// http://localhost:3000/set/off
// http://localhost:3000/status
// http://localhost:3000/switch
// http://localhost:3000/coffee