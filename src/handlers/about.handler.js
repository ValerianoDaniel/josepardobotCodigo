const { getAboutInfo } = require("../services/about.service");
const { formatAbout } = require("../utils/aboutFormatter");
const aboutKeyboard = require("../keyboards/about.keyboard");
const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerAboutHandler(bot) {

    // Obtenemos la información una sola vez
    const about = getAboutInfo();

    // Menú principal del módulo
    bot.hears(/Conoce/i, (ctx) => {
        ctx.reply(
            formatAbout(about),
            aboutKeyboard
        );
    });

    // Historia
    bot.hears("📜 Historia", (ctx) => {

        const history = about.history.highlights
            .map(item => `• ${item}`)
            .join("\n");

        ctx.reply(
            `${about.history.title}

📅 Fundación: ${about.history.founded}

${history}`
        );

    });

    // Misión
    bot.hears("🎯 Misión", (ctx) => {

        ctx.reply(
            `${about.mission.title}

${about.mission.description}`
        );

    });

    // Visión
    bot.hears("👁️ Visión", (ctx) => {

        ctx.reply(
            `${about.vision.title}

${about.vision.description}`
        );

    });

    // Infraestructura
    bot.hears("🏢 Infraestructura", (ctx) => {

        const facilities = about.infrastructure.facilities
            .map(item => `• ${item}`)
            .join("\n");

        ctx.reply(
            `${about.infrastructure.title}

📍 Dirección
${about.infrastructure.location}

🕒 Horario
${about.infrastructure.hours}

🏢 Instalaciones

${facilities}`
        );

    });

    // Beneficios
    bot.hears("⭐ ¿Por qué estudiar en José Pardo?", (ctx) => {

        const benefits = about.whyStudyHere.benefits
            .map(item => `• ${item}`)
            .join("\n");

        ctx.reply(
            `${about.whyStudyHere.title}

${benefits}`
        );

    });

    // Volver
    bot.hears("⬅️ Volver", (ctx) => {

        ctx.reply(
            `🏠 Menú Principal

Selecciona una opción.`,
            mainMenuKeyboard
        );

    });

}

module.exports = registerAboutHandler;