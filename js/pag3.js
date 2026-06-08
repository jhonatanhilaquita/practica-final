var checkForm = document.getElementById("checkForm");
var mensaje = document.getElementById("mensaje");

checkForm.addEventListener("submit", function(event) {
    event.preventDefault();
    var nombre = document.getElementById("nombre").value.trim();
    var email = document.getElementById("email").value.trim();
    var producto = document.getElementById("producto").value.trim();

    if (nombre === "" || email === "" || producto === "") {
        mensaje.textContent = "Por favor completa todos los campos.";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "Todos los campos están llenos. Listo!";
        mensaje.style.color = "green";
    }
});