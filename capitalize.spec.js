const capitalize = require("./capitalize");

test("First string capitalize", () => {
    expect(capitalize("roman")).toBe("Roman");
})