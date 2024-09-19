// return a function that removes duplicates from an array of objects based on a unique field
function createSanitizer(uniqueField) {
  return function (array) {
    const dupes = new Set();
    return array.filter((item) => {
      const isDuplicate = dupes.has(item[uniqueField]);
      dupes.add(item[uniqueField]);
      return !isDuplicate;
    });
  };
}

module.exports = createSanitizer;
