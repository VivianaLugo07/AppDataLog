import mqtt from 'mqtt'



let botoncerrarSesion = document.getElementById("button_cerrar_sesion");
function cerrarSesion() {
    alert("Sesión cerrada.");
    window.location.href = "sesion_index.html";
}
botoncerrarSesion.addEventListener("click", cerrarSesion);





