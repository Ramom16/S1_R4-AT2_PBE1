const express = require('express');
const app = express();
const PORT = 8082;
const fs = require('fs');

app.get("/usuarios", (req, res) => {
    try {
        const data = fs.readFileSync("usuarios.json","utf-8");

        let usuarios = JSON.parse(data);

        res.status(200).json(usuarios);

       
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ mesage: "Erro interno no servidor! " });
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`);
})
