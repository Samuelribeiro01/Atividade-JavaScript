const imagem = document.getElementById("meuEmoji");

imagem.addEventListener("mouseover", () => {
    imagem.src = "imagem2.jpg";
});

imagem.addEventListener("mouseout", () => {
    imagem.src = "imagem1.jpg";
});