require("dotenv").config();
const { Telegraf } = require("telegraf");

const registerStartCommand = require("./commands/start.command");
const registerCareersHandler = require("./handlers/careers.handler");
const registerAdmissionHandler = require("./handlers/admission.handler");
const registerAboutHandler = require("./handlers/about.handler");
const registerLocationHandler = require("./handlers/location.handler");
const registerContactHandler = require("./handlers/contact.handler");
const registerFaqHandler = require("./handlers/faq.handler");
const registerDefaultHandler = require("./handlers/default.handler");

const bot = new Telegraf(process.env.BOT_TOKEN);

registerStartCommand(bot);
registerDefaultHandler(bot);
registerFaqHandler(bot);
registerContactHandler(bot);
registerLocationHandler(bot);
registerAboutHandler(bot);
registerAdmissionHandler(bot);
registerCareersHandler(bot);


bot.launch();
console.log("🤖 JPardoBot está en funcionamiento...");
