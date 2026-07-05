const { Markup } = require("telegraf");

const mainMenuKeyboard = Markup.keyboard([
    ["🎓 Carreras", "📝 Admisión"],
    ["🏫 Conoce el Instituto", "📍 Ubicación"],
    ["📞 Contacto", "❓ Preguntas Frecuentes"]
])
.resize()
.oneTime(false);

module.exports = mainMenuKeyboard;