# ***REMOVED***-remove-duplicates

## Description

This app sanitizes a JSON tree by traversing a set of given paths and removes duplicate entries based on a sanitizer key.

## Requirements

- npm
- node.js 10 or above (to support async/await)

## Installation

To install and run this app:

```
npm i
node index.js
```

## Configure

The `index.js` file contains a couple of config parameters:

- `sourceFile`: the JSON file to sanitize
- `destFile`: the sanitized JSON file to output
- `paths`: array of nodes in the JSON tree to sanitize
- `sanitizeField`: the field to identify duplicates

If the `sanitizeField` is the same for one or more entries of the same node, the duplicates will be removed.

## Tests

There are basic Mocha tests for each function, located next to each file. Run the following to run them:

```
npm test
```

## Potential improvements

- Right now, traversal only works on arrays contain objects, containing nested arrays. For a different structure, one would have to revisit the `traverseTree` function
- Sanitization is currently using a unique field to identify duplicates in an array. For deeper object comparison, one would have to revisit the `createSanitizer` function
- Performance could be improved by not traversing the whole tree for each path, but instead return individual nested arrays in the `paths` reducer of `sanitizeApplicationSchema`
