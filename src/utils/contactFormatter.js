function formatContact(contact) {

    const phones = contact.phones
        .map(phone => `📞 ${phone}`)
        .join("\n");

    return `
${contact.title}

${phones}

📧 Correo
${contact.email}

🌐 Página web
${contact.website}

📘 Facebook
${contact.social.facebook}

▶️ Tiktok
${contact.social.tiktok}

▶️ Instagram
${contact.social.instagram}
`;

}

module.exports = {
    formatContact
};