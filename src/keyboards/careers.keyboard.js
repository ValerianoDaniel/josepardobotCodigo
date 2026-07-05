const { Markup } = require("telegraf");
const { getAllCareers } = require("../services/career.service");

const careers = getAllCareers();

const buttons = careers.map(career => [career.name]);

buttons.push(["⬅️ Volver al menú principal"]);

const careersKeyboard = Markup.keyboard(buttons)
    .resize()
    .oneTime(false);

module.exports = careersKeyboard;