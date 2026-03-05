/*
const TOKEN = "8731988014:AAHeNxts7gPPORMffnOPs4nX6_fcE1LOyRo";
const CHAT_ID = 6185059540; // Pon aquí tu número de ID

document.getElementById("miFormulario").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const plan = document.getElementById("plan").value;
    const mensaje = document.getElementById("mensaje").value;

    const texto = `🏋️‍♂️ *NUEVO CLIENTE* 🏋️‍♂️\n\n` +
                  `👤 *Nombre:* ${nombre}\n` +
                  `📧 *Email:* ${email}\n` +
                  `💎 *Plan:* ${plan}\n` +
                  `💬 *Mensaje:* ${mensaje}`;

    const url = `https://api.telegram.org/bot${TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(texto)}&parse_mode=Markdown`;

    fetch(url)
        .then(res => {
            if (res.ok) {
                alert("✅ ¡Mensaje enviado con éxito! Revisa tu Telegram.");
                this.reset();
            } else {
                alert("❌ Error al enviar. Revisa el Token o ID.");
            }
        })
        .catch(err => alert("Error de red: " + err));
});
*/



// ACORDEÓN DE LAS PREGUNTAS FRECUENTES

// Primero tenemos que coger todos los titulos del HTML que seria cada pregunta

const tituloPreguntas = document.querySelectorAll('.titulo-preguntas')

// Luego como querySelectorAll devuelve una lista, hay que pasar por cada uno de los elementos para luego poder poner el lisener

tituloPreguntas.forEach(titulo => {
    // ahora le indicamos que por cada titulo, se quede escuchando un clic
    titulo.addEventListener('click', () =>  {

         // aqui definimos otra constante que es la del icono del acordeon (+)
        const icono = titulo.querySelector('.icono-acordeon')
        
        // Aqui definimos la respuesta actual, es decir comprobarmos si la respuesta tiene la etiqueta mostrar o no y nos devuelve un true o false
        let respuestaActual = titulo.nextElementSibling.classList.contains('mostrar')

        // Ahora vamos a hacer como un reset o limpieza para que cuando se abra una respuesta las demas se cierren
        tituloPreguntas.forEach(elemento => {
            elemento.querySelector('.icono-acordeon').textContent = "+" 
            const respuestaCerrar = elemento.nextElementSibling
            respuestaCerrar.classList.remove('mostrar')
            elemento.classList.remove('titulo-activo') 
        })

        const respuesta = titulo.nextElementSibling; // aqui definimos una constante que seria el siguiente elemento dentro de los titulos que es la respuesta

        // Aqui definimos que le cambie la clase a titulo-activo para que yo le pueda dar el CSS estilo para cuando este mostrando la respuesta

        // Aqui vamos a definir como se tiene que comportar el icono cuando se muestre la respuesta y cuando no

        if (respuestaActual === false) { // aqui decimos: si la variable de "respuestaActual" devuelve un "false", es decir, que no tiene na etiqueta "mostrar" hacemos:
            respuesta.classList.add('mostrar') // le añadimos la etiqueta "mostrar"
            titulo.classList.add('titulo-activo'); // y le añadimos al titulo la etiqueta "titulo-activo", que me va a servir para darle yo estilos en CSS
            icono.textContent = "-" // se convierte el icono en "-"
        } else { // si la variable devuelve true, es decir que si tiene la etiqueta mostrar:
            icono.textContent = "+" // se ve el icono en "+"
        }
})});


// BOTÓN PARA VOLVER ARRIBA 

const btnSubir = document.getElementById('btn-arriba')

window.addEventListener('scroll', () => {

    // Calculamos cuanto ha bajado el usuario en la web
    let progresoPantalla = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100

    // Creamos un if para que salga el boton cuando el usuario baje una parte de la pantalla
    if (progresoPantalla >= 20) { // si el calculo del progreso de la pantalla sale >= 20 ocurre:
        btnSubir.classList.add('btn-volverArriba-aparecer') // se le añade la clase "btn-volverArriba-aparecer" 
    } else {
        btnSubir.classList.remove('btn-volverArriba-aparecer') // si no, se le borra la clase
    }

})

    // La accion que debe de ocurrir cuando el boton se pulse el botón
    btnSubir.addEventListener('click', () => { // añadimos un evento que escuche el clic
        window.scrollTo({ top: 0, behavior: 'smooth'}) // cuando se haga el clic, se va el scroll de la pantlla hacia arriba del todo 
    })


// Menú hamburgues para la versión móvil

// Definimos una constante que será el menu hamburguesa y otra que sera el menu que se despliega con las paginas por las que se puede navegar
const logoHamburguesa = document.querySelector('.svg-menu-hamburguesa')
const menuDesplegado = document.querySelector('.menu-paginas')
const logoHamburguesaCerrado = document.querySelector('.svg-menu-hamburguesa-cerrar')

logoHamburguesa.addEventListener('click', () => {
    menuDesplegado.classList.toggle('menu-paginas-abierto') 
    logoHamburguesaCerrado.classList.add('menu-hamburguesa-cerrado-aparecer')

})


// CARRUSEL DE TESTIMONIOS
const carruselTestimonios = document.querySelector('.carrusel-testimonios')
const botonesCarrusel = document.querySelectorAll('.carrusel-btn')
let indiceActual = 0
const totalSlides = document.querySelectorAll('.img-cambiosFisicos').length

botonesCarrusel[0].addEventListener('click', () => {
    indiceActual = indiceActual === 0 ? totalSlides - 1 : indiceActual - 1
    carruselTestimonios.style.transform = `translateX(-${indiceActual * 100}%)`
})

botonesCarrusel[1].addEventListener('click', () => {
    indiceActual = indiceActual === totalSlides - 1 ? 0 : indiceActual + 1
    carruselTestimonios.style.transform = `translateX(-${indiceActual * 100}%)`
})