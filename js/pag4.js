var botonCalc = document.getElementById("calcular");
var resultado = document.getElementById("resultado");

botonCalc.addEventListener("click", function() {
    var baseOrigen = parseInt(document.getElementById("baseOrigen").value, 10);
    var numero = document.getElementById("numero").value.trim();
    var baseDestino = parseInt(document.getElementById("baseDestino").value, 10);

    if (!numero || isNaN(baseOrigen) || isNaN(baseDestino)) {
        resultado.textContent = "Por favor completa todos los campos correctamente.";
        resultado.style.color = "red";
        return;
    }

    try {
        var valor = parseInt(numero, baseOrigen);
        if (isNaN(valor)) {
            throw new Error("Número inválido para la base de origen");
        }
        var convertido = valor.toString(baseDestino).toUpperCase();
        resultado.textContent = "Resultado: " + convertido;
        resultado.style.color = "green";
    } catch (err) {
        resultado.textContent = "Error: " + err.message;
        resultado.style.color = "red";
    }
});