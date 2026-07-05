// services/about.service.js
const aboutInfo = require("../data/about.json");

function getAboutInfo() {
    return aboutInfo;
}

module.exports = { getAboutInfo };
