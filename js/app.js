// =========================================================
    // MENÚ HAMBURGUESA PARA MÓVILES
    // =========================================================
    const barraMenu = document.querySelector(".barra-menu");
    const menu = document.querySelector(".menu");

    if (barraMenu && menu) {
        // Creamos el botón hamburguesa
        const btnHamburguesa = document.createElement("button");
        btnHamburguesa.className = "btn-hamburguesa";
        btnHamburguesa.setAttribute("aria-label", "Abrir menú");
        btnHamburguesa.innerHTML = "&#9776;"; // Icono de tres líneas (☰)

        // Lo insertamos antes de la etiqueta <nav>
        const nav = barraMenu.querySelector("nav");
        barraMenu.insertBefore(btnHamburguesa, nav);

        // Alternar visibilidad al hacer clic
        btnHamburguesa.addEventListener("click", () => {
            menu.classList.toggle("menu-abierto");
            const estaAbierto = menu.classList.contains("menu-abierto");
            btnHamburguesa.innerHTML = estaAbierto ? "&#10005;" : "&#9776;"; // Cambia entre ☰ y ✕
        });
    }

    
    const botonTema=document.querySelector('.back-to-top');
    let modoOscuro=false;
    botonTema. addEventListener ("click", function(){
if (modo0scuro===false) {
mododescuro-true;
document.body.style.backgroundcolor - "#1020id"; document.body.style.color = "•#f6f5f1";
}else{
modooscuro=false;
document.body.style.backgroundcolor = "#f6f5f1";
document.body.style.color="#1020id";
}
    })
window.addEventListener('scroll', function (){
var posicion=window.scrolly + 100;
for(var i=0;i<SpeechRecognitionResult.length)

})
//falta codigo de este ejemplo
