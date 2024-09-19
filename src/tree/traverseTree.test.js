var assert = require("assert");
const traverseTree = require("./traverseTree");

const tree = {
  versions: [
    {
      objects: [
        { key: 1 },
        { key: 2 },
        { key: 3, fields: [{ key: 31 }, { key: 32 }] },
      ],
      scenes: [
        { key: 1, views: [{ key: 11 }] },
        { key: 2, views: [{ key: 21 }] },
      ],
    },
  ],
};

describe("Traverse tree", function () {
  it("should traverse a nested node and return the full tree", function () {
    const res = traverseTree(tree, "versions.objects", (el) => el);
    assert(res.versions.length === 1);
    assert(res.versions[0].objects.length === 3);
    assert(res.versions[0].scenes.length === 2);
  });

  it("should traverse a nested node and run a callback on its leafs", function () {
    let i = 0;
    const res = traverseTree(tree, "versions.objects", (node) =>
      node.map((leaf) => ({ ...leaf, traversed: true }))
    );

    assert(res.versions[0].objects[0].traversed === true);
    assert(res.versions[0].objects[1].traversed === true);
    assert(res.versions[0].objects[2].traversed === true);
  });

  it("should support multiple levels of nesting", function () {
    const res = traverseTree(tree, "versions.scenes.views", (node) =>
      node.map((leaf) => ({ ...leaf, traversed: true }))
    );

    assert(res.versions[0].scenes[0].views[0].traversed === true);
  });
});
