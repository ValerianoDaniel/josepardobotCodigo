const { getFaqInfo } = require("../services/faq.service");
const { formatFaq } = require("../utils/faqFormatter");
const faqKeyboard = require("../keyboards/faq.keyboard");
const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerFaqHandler(bot) {

    const faq = getFaqInfo();

    bot.hears("❓ Preguntas Frecuentes", (ctx) => {

        ctx.reply(
            formatFaq(faq),
            faqKeyboard
        );

    });

    faq.questions.forEach(item => {

        bot.hears(item.question, (ctx) => {

            ctx.reply(
`${item.question}

${item.answer}`
            );

        });

    });

    bot.hears("⬅️ Volver", (ctx) => {

        ctx.reply(
`🏠 Menú Principal

Selecciona una opción.`,
            mainMenuKeyboard
        );

    });

}

module.exports = registerFaqHandler;