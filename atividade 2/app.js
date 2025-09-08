const express = require('express');
const app = express();
const PORT = 8083;
const fs = require('fs');

app.get("/usuarios", (req, res) => {
    try {
        const data = fs.readFileSync("usuarios.json", "utf-8");

        let usuarios = JSON.parse(data);
        const { nomeUsuarios } = req.query;

        if (nomeUsuarios) {
            usuarios = usuarios.filter(
                usuario => usuario.nome.toLowerCase()
                    .includes(nomeUsuarios.toLowerCase())
            )
        }

        res.status(200).json(usuarios);


    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ message: "Erro interno no servidor! " });
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`);
})
