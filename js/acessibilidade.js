function alterarAcessibilidade(){
    const botaoAcessibilidade = document.getElementById("btnAcessibilidade");

    document.body.classList.toggle("acessibilidade");
    
    if(document.body.classList.contains("acessibilidade")){
        botaoAcessibilidade.value("Modo Normal");
        localStorage.setItem("modo", "acessibilidade");
    } else{
        botaoAcessibilidade.inert("Modo Acessibilidade");
        localStorage.setItem("modo", "normal");
    }
}

document.addEventListener("DOMContentLoaded", ()=>{
    const modo = localStorage.getItem("modo");
    const botao = document.getElementById("btnAcessibilidade");

    if(modo === "acessibilidade"){
        document.body.classList.add("acessibilidade");
        botao.value("Modo Normal")
    }
})