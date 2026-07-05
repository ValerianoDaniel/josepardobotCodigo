function formatLocation(location) {

    return `
${location.title}

🏫 Dirección

${location.address}

🕒 Horario de atención

${location.schedule}

🗺️ A continuación te enviaremos nuestra ubicación en el mapa.
`;

}

module.exports = {
    formatLocation
};