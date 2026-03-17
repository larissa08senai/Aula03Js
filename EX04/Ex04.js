document.getElementById("btnPrimeiroCurso").addEventListener("click", function() {
    var primeiroItem = document.querySelector('li');

    document.getElementById("inputPrimeiroCurso").value = primeiroItem.textContent;

});

document.getElementById("btnSegundoCurso").addEventListener("click", function() {
    var segundoItem = document.querySelectorAll('li');

    document.getElementById("inputSegundoCurso").value = segundoItem[1].textContent;
});

document.getElementById("btnTerceiroCurso").addEventListener("click", function() {
    var terceiroItem = document.querySelectorAll('li');

    document.getElementById("inputTerceiroCurso").value = terceiroItem[2].textContent;
});