const fs = require("fs").promises;
var assert = require("assert");
const writeJson = require("./writeJson");
const path = require("path");

const testPath = path.resolve(process.cwd(), "fixtures", "writeTest.json");

function removeFile() {
  fs.rm(testPath, {
    force: true,
  });
}

describe("write JSON", function () {
  before(() => removeFile());
  after(() => removeFile());

  it("should write a JSON file", async function () {
    await writeJson(testPath, JSON.stringify({ key: "value" }));
    const res = await fs.stat(testPath);

    assert.ok(res);
  });
});
