lucide.createIcons();

const texto = "Desenvolvemos soluções de automação para simplificar tarefas \n repetitivas, otimizar processos e proporcionar mais \n praticidade ao seu dia a dia.";

let i = 0;

function escreverTexto() {
    if (i < texto.length) {
        document.getElementById("texto-digitado").textContent += texto.charAt(i);
        i++;
        setTimeout(escreverTexto, 50);
    }
}

escreverTexto();