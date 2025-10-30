document.getElementById("loginForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, senha })
  });
  const data = await res.json();

  if (data.success) {
    localStorage.setItem("usuarioLogado", data.usuario);
    window.location.href = "visualizacao.html";
  } else {
    alert(data.error);
  }
});

document.getElementById("cadastroForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const usuario = document.getElementById("usuarioCadastro").value.trim();
  const senha = document.getElementById("senhaCadastro").value.trim();
  const idade = document.getElementById("idade").value.trim();
  const localizacao = document.getElementById("localizacao").value.trim();
  const interesses = document.getElementById("interesses").value.trim();

  const res = await fetch("/cadastro", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, senha, idade, localizacao, interesses })
  });
  const data = await res.json();

  if (data.success) {
    alert("Cadastro realizado!");
    window.location.href = "index.html";
  } else {
    alert(data.error);
  }
});
