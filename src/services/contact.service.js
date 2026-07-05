const contact = require("../data/contact.json");

function getContactInfo() {
    return contact;
}

module.exports = {
    getContactInfo
};