const { Markup } = require("telegraf");

    const admissionKeyboard = Markup.keyboard([
        ["📄 Requisitos"],
        ["📅 Cronograma"],
        ["🌐 Inscripción"],
        ["🎓 Modalidades de Ingreso"],
        ["⬅️ Volver"]
    ])
    .resize()
    .oneTime(false);

module.exports = admissionKeyboard;
