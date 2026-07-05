const { getContactInfo } = require("../services/contact.service");
const { formatContact } = require("../utils/contactFormatter");
const mainMenuKeyboard = require("../keyboards/mainMenu.keyboard");

function registerContactHandler(bot) {

    const contact = getContactInfo();

    bot.hears("📞 Contacto", (ctx) => {

        ctx.reply(
            formatContact(contact),
            mainMenuKeyboard
        );

    });

}

module.exports = registerContactHandler;