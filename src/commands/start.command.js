const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerStartCommand(bot) {

    bot.start((ctx) => {

        const nombre = ctx.from.first_name;

        ctx.reply(
`🎓 ¡Bienvenido al Asistente Virtual del Instituto José Pardo!

Hola, ${nombre}! 👋

Nos alegra que estés interesado en formar parte de nuestra comunidad educativa.

Aquí podrás conocer:

🎓 Nuestras carreras profesionales.
📝 El proceso de admisión.
🏫 Información sobre el instituto.
📍 Nuestra ubicación.
📞 Canales de contacto.
❓ Preguntas frecuentes.

✨ Descubre por qué miles de estudiantes eligen el Instituto José Pardo para construir su futuro profesional.

👇 Selecciona una opción del menú para comenzar.`,
            mainMenuKeyboard
        );

    });

}

module.exports = registerStartCommand;