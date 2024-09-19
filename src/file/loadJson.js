const fs = require("fs").promises;

async function loadFile(file) {
  let data = null;
  try {
    data = await fs.readFile(file, "utf8");
  } catch (error) {
    console.error("Error reading file:", error);
    return null;
  }

  let json = null;

  try {
    json = JSON.parse(data);
  } catch (error) {
    console.error("Error parsing JSON:", error);
  }

  return json;
}

module.exports = loadFile;
