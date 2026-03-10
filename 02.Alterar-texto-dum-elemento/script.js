function alterarConteudo() {
    const titulo = document.getElementById("tituloPrincipal");
    const paragrafo = document.getElementById("descricao");

    titulo.textContent = "Título atualizado! 😎";
    paragrafo.innerHTML = "Este site possui interatividade com JavaScript!";
}