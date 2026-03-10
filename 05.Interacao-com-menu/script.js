console.log("O arquivo JS foi carregado com sucesso!");

const links = document.querySelectorAll(".link-menu");
console.log("Quantidade de links encontrados:", links.length);

function exibirMensagem(evento) {
    evento.preventDefault();
    const nomeDaSecao = evento.target.innerText;
    alert("Você acessou a seção " + nomeDaSecao);
}

links.forEach(link => {
    link.addEventListener("click", exibirMensagem);
});