document.getElementById("btnContar").addEventListener("click", function() {
    var cursos = document.getElementsByTagName("li");
   /* var texto = [];
    for (var i = 0; i < cursos.length; i++) {
        texto.push(cursos[i].textContent);
    }*/
   let cursosT = document.getElementsByTagName("li").length;

   document.getElementById("txtResultado").value = "Total de cursos: " + cursosT;

});
   