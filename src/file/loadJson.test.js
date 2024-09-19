var assert = require("assert");
const loadJson = require("./loadJson");
const path = require("path");

const testPath = path.resolve(process.cwd(), "fixtures", "test.json");

describe("load JSON", function () {
  it("should load and parse a JSON file", async function () {
    const json = await loadJson(testPath);
    assert.strictEqual(typeof json, "object");
    assert.strictEqual(json.testKey, "testValue");
  });
});
