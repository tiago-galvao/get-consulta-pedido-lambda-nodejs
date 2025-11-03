export default {
    preset: "ts-jest",
    testEnvironment: "node",
    moduleFileExtensions: ["ts", "js"],
    roots: ["<rootDir>/tests"],
    moduleNameMapper: {
      "^(\\.{1,2}/.*)\\.js$": "$1"
    }
  }