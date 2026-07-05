const admission = require("../data/admission.json");

function getAdmissionInfo() {
    return admission;
}

module.exports = {
    getAdmissionInfo
};
