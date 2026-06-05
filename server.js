const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/webhook", (req, res) => {

    console.log("DONASI MASUK");
    console.log(req.body);

    res.sendStatus(200);
});

app.get("/", (req, res) => {
    res.send("Saweria Webhook Online");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running ${PORT}`);
});