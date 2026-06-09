const cadastro = document.querySelector("form");

cadastro.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const user = document.querySelector("#user").value;
  const password = document.querySelector("#password").value;
  const Cpassword = document.querySelector("#Cpassword").value;

  if (!user || !password) return alert("preencha todos campos");

  if (password != Cpassword) return alert("As senhas devem ser iguais");

  try {
    const resposta = await fetch("http://localhost:3000/cadastro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user,
        password,
      }),
    });
    alert(resposta);
    if (resposta.status != 201) return alert("Erro ao logar");
    window.location.replace("login.html");
  } catch (error) {
    console.log(error);
  }
});
