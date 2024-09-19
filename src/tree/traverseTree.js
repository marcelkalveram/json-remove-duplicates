// returns an updated tree after visiting a path and running a callback function on each of its array elements
function traverseTree(tree, path, cb) {
  const paths = path.split(".");
  const currentPath = paths[0];
  const nestedArray = tree[currentPath];

  const isLeaf = paths.length === 1;

  return {
    ...tree,
    [currentPath]: isLeaf
      ? cb(nestedArray)
      : nestedArray.map((nestedItem) =>
          traverseTree(nestedItem, paths.slice(1).join("."), cb)
        ),
  };
}

module.exports = traverseTree;
