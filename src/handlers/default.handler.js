const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerDefaultHandler(bot) {

    // Saludos
    bot.hears(/^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches)$/i, (ctx) => {

        ctx.reply(
`👋 ¡Hola!

Bienvenido al Asistente Virtual del Instituto José Pardo.

Estoy aquí para ayudarte a conocer nuestras carreras, el proceso de admisión y toda la información de nuestro instituto.

👇 Selecciona una opción del menú.`,
            mainMenuKeyboard
        );

    });

    // Gracias
    bot.hears(/^(gracias|muchas gracias|te lo agradezco)$/i, (ctx) => {

        ctx.reply(
`😊 ¡Con mucho gusto!

Si tienes otra consulta, estaré encantado de ayudarte.

👇 Puedes seguir utilizando el menú.`,
            mainMenuKeyboard
        );

    });

    // Despedidas
    bot.hears(/^(adiós|adios|hasta luego|nos vemos|chau|chao)$/i, (ctx) => {

        ctx.reply(
`👋 ¡Gracias por comunicarte con el Instituto José Pardo!

Esperamos verte pronto como uno de nuestros estudiantes.

¡Hasta luego! 🎓`
        );

    });

}

module.exports = registerDefaultHandler;