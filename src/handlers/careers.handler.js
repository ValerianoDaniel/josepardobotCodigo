const careersKeyboard = require("../keyboards/careers.keyboard");
const { getCareerByName } = require("../services/career.service");
const navigationKeyboard = require("../keyboards/navigation.keyboard");
const { formatCareer } = require("../utils/careerFormatter");
const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

// careers.handler.js
function registerCareersHandler(bot) {
    bot.hears("🎓 Carreras", (ctx) => {
        ctx.reply(
            "🎓 Estas son nuestras carreras disponibles.\n\nSelecciona una para conocer más información.",
            careersKeyboard
        );
    });

    bot.hears("⬅️ Volver al menú principal", (ctx) => {
        ctx.reply(
            `🏠 Menú Principal\n\nSelecciona una opción.`,
            mainMenuKeyboard
        );
    });

    bot.hears("🏠 Menú Principal", (ctx) => {
        ctx.reply(
            `🏠 Menú Principal\n\nSelecciona una opción.`,
            mainMenuKeyboard
        );
    });


    bot.hears(/.*/, (ctx) => {
        const career = getCareerByName(ctx.message.text);
        if (!career) return;
        ctx.reply(formatCareer(career), navigationKeyboard);
    });
}


module.exports = registerCareersHandler;