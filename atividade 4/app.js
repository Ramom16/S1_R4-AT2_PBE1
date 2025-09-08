const express = require('express');
const app = express();
const PORT = 8084;
const fs = require('fs');

app.get("/livros", (req, res) => {
    try {
        const data = fs.readFileSync("./livros.json", "utf-8");
        let livros = JSON.parse(data);
        const { titulo, autor, ano } = req.query;

        if (autor) { // Aqui minha lógica foi filtra os livros a partir do nome dos autores
            livros = livros.filter(
                livro => livro.autor.toLowerCase()
                    .includes(autor.toLowerCase())
            );
        }

        if (titulo) { // Mesma lógica que o de cima
            livros = livros.filter(
                livro => livro.titulo.toLowerCase()
                    .includes(titulo.toLowerCase())
            );
        }

        if (ano) { // A mesma tbm 
            livros = livros.filter(
                livro => livro.ano >= parseInt(ano)
            );
        }

        return res.status(200).json(livros); // irá retornar o status 200 caso o usuário consiga fazer a pesquisa

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ mesage: "Erro interno no servidor!" });
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`);
})
