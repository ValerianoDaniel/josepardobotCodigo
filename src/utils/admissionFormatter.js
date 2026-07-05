function formatAdmission(admission) {
    return `
${admission.title}

👋 ¡Bienvenido!

Aquí encontrarás toda la información relacionada con el proceso de admisión.

Selecciona una opción del menú para continuar.
`;
}

module.exports = {
    formatAdmission
};