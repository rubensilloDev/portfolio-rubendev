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
                alert("✅ ¡Mensaje enviado con éxito!");
                this.reset();
            } else {
                alert("❌ Error al enviar");
            }
        })
        .catch(err => alert("Error de red: " + err));
});
