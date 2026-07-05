const { getLocationInfo } = require("../services/location.service");
const { formatLocation } = require("../utils/locationFormatter");

function registerLocationHandler(bot) {

    const location = getLocationInfo();

    bot.hears("📍 Ubicación", async (ctx) => {

        // Primero enviamos la información
        await ctx.reply(
            formatLocation(location)
        );

        // Después enviamos el mapa
        await ctx.replyWithLocation(
            location.coordinates.latitude,
            location.coordinates.longitude
        );

    });

}

module.exports = registerLocationHandler;