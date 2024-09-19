const fs = require("fs").promises;

async function writeJson(filename, content) {
  await fs.writeFile(filename, content, "utf8");
}

module.exports = writeJson;
