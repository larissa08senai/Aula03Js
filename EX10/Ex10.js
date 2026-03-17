document.getElementById("btnAdicionar").addEventListener("click", function() {

    let cursoDigitado = document.getElementById("inputCurso").value;

    let novoCurso = document.createElement("li");
    novoCurso.textContent = cursoDigitado;

    document.getElementById("lista").appendChild(novoCurso);

});