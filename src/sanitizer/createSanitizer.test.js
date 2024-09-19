var assert = require("assert");
const createSanitizer = require("./createSanitizer");

describe("Create sanitizer", function () {
  it("should create a function that sanitizes an array using a callback", async function () {
    const sanitize = createSanitizer("key");
    assert(typeof sanitize === "function");
  });

  it("should remove duplicates from an array, based on the given field", async function () {
    const array = [
      {
        key: 1,
      },
      {
        key: 2,
      },
      {
        key: 2,
      },
    ];

    const sanitize = createSanitizer("key");
    const res = sanitize(array);
    assert(res.length === 2);
  });

  it("should not remove elements if field is distinct for each element", async function () {
    const array = [
      {
        key: 1,
        name: "test",
      },
      {
        key: 2,
        name: "test",
      },
      {
        key: 3,
        name: "test",
      },
    ];

    const sanitize = createSanitizer("key");
    const res = sanitize(array);
    assert(res.length === 3);
  });
});
