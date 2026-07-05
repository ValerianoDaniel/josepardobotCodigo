// keyboards/about.keyboard.js
const { Markup } = require("telegraf");

const aboutKeyboard = Markup.keyboard([
    ["📜 Historia"],
    ["🎯 Misión"],
    ["👁️ Visión"],
    ["🏢 Infraestructura"],
    ["⭐ ¿Por qué estudiar en José Pardo?"],
    ["⬅️ Volver"]
])
    .resize()
    .oneTime(false);

module.exports = aboutKeyboard;
