const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});
app.get("/canciones", (req, res) => {
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    res.json(repertorio);
});
app.post("/canciones", (req, res) => {
    const nuevaCancion = req.body;
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    repertorio.push(nuevaCancion);
    fs.writeFileSync("repertorio.json", JSON.stringify(repertorio, null, 2));
    res.status(201).send("Canción agregada");
});
app.put("/canciones/:id", (req, res) => {
    const { id } = req.params;
    const edicion = req.body;
    let repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    repertorio = repertorio.map(c => c.id == id ? edicion : c);
    fs.writeFileSync("repertorio.json", JSON.stringify(repertorio, null, 2));
    res.send("Canción editada");
});
app.delete("/canciones/:id", (req, res) => {
    const { id } = req.params;
    let repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    repertorio = repertorio.filter(c => c.id != id);
    fs.writeFileSync("repertorio.json", JSON.stringify(repertorio, null, 2));
    res.send("Canción eliminada");
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));