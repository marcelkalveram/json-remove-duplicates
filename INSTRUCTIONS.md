# Remove Duplicates From Mock Knack Application Schema

Knack is a no-code platform that includes an online database. Knack users will at times, through unexpected API usage or an unknown bug, corrupt their application schemas. One common issue they may run into is having duplicate definitions of objects, fields, scenes or views in their application schema. These duplicates cannot be removed by the Knack UI and lead to TypeErrors and other problems.

The purpose of this coding exercise is to create a Node.js application that can programmatically remove all duplicate fields, objects, scenes or views from the given mock application schema and output a new sanitized version.

The `mock_application.json` file in this repository contains data which represents an actual Knack application schema including all currently existing properties. Your code should process the data, remove any duplicates, and output a new JSON file `clean_application.json` which retains all other properties of the Knack application.

Within a standard Knack application there is a `versions` property which has 2 collections:
1. `objects`: an array of Knack "objects"
    1. `objects.fields`: each object contains an array of Knack "fields" which belong to that object
2. `scenes`: an array of Knack "scenes"
    1. `scenes.views`: each scene contains an array of Knack "views" which belong to that scene

## Requirements
- The code should be written in Javascript or Typescript and utilize the Node.js framework
- We expect tests (unit tests on business logic, etc. - whatever you are comfortable with)
- We expect to see documentation in the form of a README
- We're looking for code that would be easy to maintain
- We're looking for code that would scale

## Time
We understand that you are busy and programming projects can take a long time. We advise spending two hours on the exercise and seeing where you get. If there are still open requirements at the end of the two-hour period, feel free to outline what it would take to complete those in your README file. If you want to keep working and take things over the finish line, great!

## Notes
- Leveraging 3rd party libraries/modules is perfectly fine

## How to submit your solution
- Please send us a zip or a tar of your project.
  - **Our hiring platform does not accept attachments.** You'll need to use a file sharing service like Google Drive, then send us a link.
- Alternatively, you may put your code in a _private_ GitHub repository. If you do this, you'll need to let us know and we can provide the GitHub username of a user who will need access.
  - Please do **not** put your code in a publicly-accessible Github repository.
