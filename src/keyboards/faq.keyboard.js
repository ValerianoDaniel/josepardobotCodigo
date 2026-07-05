const { Markup } = require("telegraf");

const faqKeyboard = Markup.keyboard([
    ["🎓 ¿Cuánto dura una carrera?"],
    ["🏛 ¿El Instituto José Pardo es público?"],
    ["📝 ¿Hay examen de admisión?"],
    ["📜 ¿Obtendré un título profesional?"],
    ["💼 ¿Las carreras tienen salida laboral?"],
    ["⬅️ Volver"]
])
.resize()
.oneTime(false);

module.exports = faqKeyboard;