document.getElementById("btnCurso").addEventListener("click", function() {
    var primeiroItem = document.querySelector('li');

    document.getElementById("inputCurso").value = primeiroItem.textContent;

});