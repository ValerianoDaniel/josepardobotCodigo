function formatCareer(career) {

    const careerFields = career.careerField
        .map(field => `• ${field}`)
        .join("\n");

    return `
━━━━━━━━━━━━━━━━━━━━━━

${career.name}

📖 Descripción
${career.description}

🎓 Grado
${career.degree}

⏳ Duración
${career.duration}

🕒 Turno
${career.shift}

💼 Campo laboral

${careerFields}

━━━━━━━━━━━━━━━━━━━━━━
`;

}

module.exports = {
    formatCareer
};