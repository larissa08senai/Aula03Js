document.getElementById("btnAvisoUm").addEventListener("click", function() {
    var avisos = document.getElementsByClassName("AvisoUm");
    var texto = [];
    for (var i = 0; i < avisos.length; i++) {
        texto.push(avisos[i].textContent);
    }

    document.getElementById("inputAvisoUm").value = texto.join(", ");
});

document.getElementById("btnAvisoDois").addEventListener("click", function() {
    var avisos = document.getElementsByClassName("AvisoDois");
    var texto = [];
    for (var i = 0; i < avisos.length; i++) {
        texto.push(avisos[i].textContent);
    }
    document.getElementById("inputAvisoDois").value = texto.join(", ");
});