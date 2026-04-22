const form = document.getElementById('formNotas');
const pPromedio = document.getElementById('promedio');
const pStatus = document.getElementById('status');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    const n1 = document.getElementById('nota1').value;
    const n2 = document.getElementById('nota2').value;
    const n3 = document.getElementById('nota3').value;
    const n4 = document.getElementById('nota4').value;

    // Validación de campos vacíos
    if (n1 === "" || n2 === "" || n3 === "" || n4 === "") {
        alert("No se debe calcular el promedio si falta alguna nota.");
        return;
    }

    const nota1 = parseFloat(n1);
    const nota2 = parseFloat(n2);
    const nota3 = parseFloat(n3);
    const nota4 = parseFloat(n4);

    const notas = [nota1, nota2, nota3, nota4];

    // Validación de rango
    for (let nota of notas) {
        if (nota < 0 || nota > 100) {
            alert("Las notas deben estar en el rango de 0 a 100.");
            return;
        }
    }

    // Cálculo del promedio (Corregido 'notal' por 'nota1')
    const promedio = Math.floor((nota1 + nota2 + nota3 + nota4) / 4);

    let status = "";
    if (promedio >= 90) {
        status = "A";
    } else if (promedio >= 70) {
        status = "B";
    } else if (promedio >= 60) {
        status = "C";
    } else if (promedio >= 50) {
        status = "D";
    } else {
        status = "E";
    }

    // Renderizado (Usando backticks `` para que las variables funcionen)
    pPromedio.innerHTML = `Promedio final: <strong>${promedio}</strong>`;
    pStatus.innerHTML = `Status según escala: <strong>${status}</strong>`;
});
