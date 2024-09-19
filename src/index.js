const loadJson = require("./file/loadJson");
const writeJson = require("./file/writeJson");
const traverseTree = require("./tree/traverseTree");
const createSanitizer = require("./sanitizer/createSanitizer");

const sourceFile = "./mock_application.json";
const destFile = "./clean_application.json";

const paths = [
  "versions.objects",
  "versions.objects.fields",
  "versions.scenes",
  "versions.scenes.views",
];

const sanitizeField = "key";

async function sanitizeApplicationSchema() {
  const json = await loadJson(sourceFile);

  const sanitize = createSanitizer(sanitizeField);
  const sanitizedJson = paths.reduce(
    (obj, path) => traverseTree(obj, path, sanitize),
    json
  );

  await writeJson(destFile, JSON.stringify(sanitizedJson, null, 2));
}

sanitizeApplicationSchema();
