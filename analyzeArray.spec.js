const analyzeArray = require("./analyzeArray");


test("Analyze an arrray to find average, min, max, length", () => {
    expect(analyzeArray([2, 3, 5, 6])).toBe([3, 2, 6, 4])
})