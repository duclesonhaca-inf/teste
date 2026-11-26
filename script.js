const botaoMenu = document.querySelector(".botao-menu");
const navegacao = document.querySelector("#navegacao");

function fecharMenu() {
  botaoMenu.setAttribute("aria-expanded", "false");
  navegacao.classList.remove("aberta");
}

botaoMenu.addEventListener("click", () => {
  const menuAberto = botaoMenu.getAttribute("aria-expanded") === "true";
  botaoMenu.setAttribute("aria-expanded", String(!menuAberto));
  navegacao.classList.toggle("aberta", !menuAberto);
});

navegacao.querySelectorAll("a").forEach((ligacao) => {
  ligacao.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") fecharMenu();
});

document.querySelector("#ano-actual").textContent = new Date().getFullYear();
