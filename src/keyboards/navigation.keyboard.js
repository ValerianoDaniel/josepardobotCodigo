const { Markup } = require("telegraf");

const navigationKeyboard = Markup.keyboard([
    ["🎓 Carreras"],
    ["🏠 Menú Principal"]
])
.resize();

module.exports = navigationKeyboard;