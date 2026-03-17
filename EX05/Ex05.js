document.getElementById("btnDisciplinaUm").addEventListener("click", function() {
    var primeiraDisciplina = document.querySelector('li');

    document.getElementById("inputDisciplinaUm").value = primeiraDisciplina.textContent;
});

document.getElementById("btnDisciplinaDois").addEventListener("click", function() {
    var segundaDisciplina = document.querySelectorAll('li');

    document.getElementById("inputDisciplinaDois").value = segundaDisciplina[1].textContent;
});

document.getElementById("btnDisciplinaTres").addEventListener("click", function() {
    var terceiraDisciplina = document.querySelectorAll('li');

    document.getElementById("inputDisciplinaTres").value = terceiraDisciplina[2].textContent;
});

document.getElementById("btnTodas").addEventListener("click", function() {
    var todasDisciplinas = document.querySelectorAll('li');
    var texto = [];
    todasDisciplinas.forEach(function(disciplina) {
        texto.push(disciplina.textContent);
    });
    document.getElementById("inputTodas").value = texto.join(', ');
});
