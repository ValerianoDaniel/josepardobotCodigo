const careers = require("../data/careers.json");

function getAllCareers() {
    return careers;
}

function getCareerByName(name) {
    return careers.find(career => career.name === name);
}



module.exports = {
    getAllCareers,
    getCareerByName,
};