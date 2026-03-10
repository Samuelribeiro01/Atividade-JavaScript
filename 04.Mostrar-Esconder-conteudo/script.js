function alterarVisibilidade() {
    const elemento = document.getElementById("areaConteudo");
    
    if (elemento.style.display == "none") {
        elemento.style.display = "block";
    } else {
        elemento.style.display = "none";
    }
}