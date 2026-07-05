const { getAdmissionInfo } = require("../services/admission.service");
const { formatAdmission } = require("../utils/admissionFormatter");
const admissionKeyboard = require("../keyboards/admission.keyboard");
const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerAdmissionHandler(bot) {

    const admission = getAdmissionInfo();

    bot.hears("📝 Admisión", (ctx) => {
        ctx.reply(
            formatAdmission(admission),
            admissionKeyboard
        );
    });

    bot.hears("📄 Requisitos", (ctx) => {

        const requirements = admission.requirements.items
            .map(item => `• ${item}`)
            .join("\n");

        ctx.reply(
`${admission.requirements.title}

${requirements}`
        );

    });

    bot.hears("📅 Cronograma", (ctx) => {

        ctx.reply(
`${admission.schedule.title}

📝 Inscripciones:
${admission.schedule.inscriptions}

📝 Examen de admisión:
${admission.schedule.exam}

📢 Publicación de resultados:
${admission.schedule.results}`
        );

    });

    bot.hears("🌐 Inscripción", (ctx) => {

        ctx.reply(
`${admission.registration.title}

${admission.registration.description}`
        );

    });

    bot.hears("🎓 Modalidades de Ingreso", (ctx) => {

        const modalities = admission.modalities.items
            .map(item =>
`🎓 ${item.type}

${item.description}`)
            .join("\n\n");

        ctx.reply(
`${admission.modalities.title}

${modalities}`
        );

    });
    bot.hears("⬅️ Volver", (ctx) => {

        ctx.reply(
`🏠 Menú Principal

Selecciona una opción.`,
            mainMenuKeyboard
        );

    });

}

module.exports = registerAdmissionHandler;