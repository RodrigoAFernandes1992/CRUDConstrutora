const login = document.querySelector("form");
const user = document.querySelector("#user");
const password = document.querySelector("#password");
console.log(user, password);
login.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  let usuario = user.value;
  let senha = password.value;
  console.log(user, password);
  if (!usuario || !senha) return alert("preencha todos campos");
  try {
    const resposta = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user: usuario,
        password: senha,
      }),
    });
    const objeto = await resposta.json();
    if (resposta.status != 200) return alert("Erro ao logar");
    window.location.href = "index.html";
    localStorage.setItem("id", objeto.id_user);
    localStorage.setItem("nome", objeto.usuario);
  } catch (error) {
    console.log(error);
  }
});
