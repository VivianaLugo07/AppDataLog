let usuarios_registrados = [
    { numTrabajador: "12345", contrasena: "password" },
    { numTrabajador: "67890", contrasena: "123456" },
    { numTrabajador: "54321", contrasena: "qwerty" },
    { numTrabajador: "09876", contrasena: "abc123" },
];

const numTrabajadorInput = document.getElementById("NumTrabajador");
const contrasenaInput = document.getElementById("Contrasena");
const botonIniciarSesion = document.getElementById("IniciarSesion");

botonIniciarSesion.addEventListener("click", (e) => {
    e.preventDefault();
    const num = (numTrabajadorInput.value || "").trim();
    const pass = contrasenaInput.value || "";

    if(num === "" || pass === "") {
        alert("Por favor, completa todos los campos.");
        return;
    } else {
        const usuarioEncontrado = usuarios_registrados.find((usuario) => 
            usuario.numTrabajador === num && usuario.contrasena === pass);
        if(usuarioEncontrado) {
            alert("Inicio de sesión exitoso.");
            window.location.href = "home_index.html";
        } else {
            alert("Inicio de sesión fallido. Verifica tus credenciales.");
        }
    }
});

