const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./database");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const PORT = 3000;

function mostrarMensagem(texto, tipo = "sucesso") {
  const div = document.createElement("div");
  div.className = `mensagem ${tipo === "erro" ? "erro" : ""}`;
  div.textContent = texto;
  document.body.prepend(div);
  div.style.display = "block";
  setTimeout(() => div.remove(), 3000);
}

// 🔐 Cadastro
app.post("/cadastro", (req, res) => {
  const { usuario, senha, idade, localizacao, interesses } = req.body;

  if (!usuario || !senha) {
    return res.status(400).json({ error: "Preencha todos os campos!" });
  }

  db.run(
    `INSERT INTO usuarios (usuario, senha, idade, localizacao, interesses) VALUES (?, ?, ?, ?, ?)`,
    [usuario, senha, idade, localizacao, interesses],
    function (err) {
      if (err) return res.status(400).json({ error: "Usuário já existe." });
      res.json({ success: true, message: "Usuário cadastrado com sucesso!" });
    }
  );
});

// 🔑 Login
app.post("/login", (req, res) => {
  const { usuario, senha } = req.body;
  db.get(
    `SELECT * FROM usuarios WHERE usuario = ? AND senha = ?`,
    [usuario, senha],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(401).json({ error: "Usuário ou senha incorretos." });
      res.json({ success: true, usuario: row.usuario });
    }
  );
});

// 💬 Criar tópico
app.post("/topicos", (req, res) => {
  const { titulo, descricao, autor } = req.body;
  db.run(
    `INSERT INTO topicos (titulo, descricao, autor) VALUES (?, ?, ?)`,
    [titulo, descricao, autor],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    }
  );
});

// 📋 Listar tópicos
app.get("/topicos", (req, res) => {
  db.all(`SELECT * FROM topicos ORDER BY id DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 💭 Adicionar comentário
app.post("/comentarios", (req, res) => {
  const { topico_id, autor, texto } = req.body;
  db.run(
    `INSERT INTO comentarios (topico_id, autor, texto) VALUES (?, ?, ?)`,
    [topico_id, autor, texto],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

// 📋 Listar comentários de um tópico
app.get("/comentarios/:topico_id", (req, res) => {
  const { topico_id } = req.params;
  db.all(
    `SELECT * FROM comentarios WHERE topico_id = ? ORDER BY id ASC`,
    [topico_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
