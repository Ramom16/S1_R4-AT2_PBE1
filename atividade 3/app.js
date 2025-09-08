const express = require('express');
const app = express();
const PORT = 8084;
const fs = require('fs');

app.get("/eventos", (req, res) => {
    try {
        
        const data = fs.readFileSync("./eventos.json", "utf-8");
        let eventos = JSON.parse(data);
        const { dataEvento } = req.query;

        

        if (dataEvento) { // Aqui é a mesma coisa
            eventos = eventos.filter(
                (evento) => evento.data >= (dataEvento)// Professor eu testei usar o evento.data = (dataEvento) e o comando retornou a data que o usuário mandar e não realmente a data do evento, tipo ele vai digitar 2020 e só vai aparecer 2020 nas datas do evento, más quando eu coloquei >= o comando retornou tudo bonitinho
            )
        }

        return res.status(200).json(eventos);
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ mesage: "Erro interno no servidor! " });
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`);
})