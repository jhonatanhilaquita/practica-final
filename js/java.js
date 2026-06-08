var usuarioValido="juanito";
var claveValida="123456";

var loginForm=document.getElementById("loginF");

loginForm.addEventListener("submit", 
    function(event){
        event.preventDefault();
        var usr1=document.getElementById("usr").value;
        var psw1=document.getElementById("psw").value;
        if(usr1==usuarioValido && psw1==claveValida){
            window.location.href="pags/pag1.html";            
        }
        else{
            alert("Usuario o contraseña incorrectos");
        }
    }
);