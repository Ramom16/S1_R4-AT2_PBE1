const express = require('express');
const app = express();
const PORT = 8084;
const fs = require('fs');

app.get("/produtos", (req, res) => {
    try {
        const data=fs.readFileSync("./produtos.json", "utf-8");
        let produtos = JSON.parse(data);
        const { pagina } = req.query;

       let resultado = [];

       


        
        
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ mesage: "Erro interno no servidor!" });
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`);
})
