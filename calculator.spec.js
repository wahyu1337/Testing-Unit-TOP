const calculator = require("./calculator");

test("Add function", () => {
    expect(calculator.add(1, 2)).toBe(3);
}) 

test("Subtract function", () => {
    expect(calculator.subtract(2, 1)).toBe(1);
})

test("Divide function", () => {
    expect(calculator.divide(4, 2)).toBe(2);
})

test("Multiply function", () => {
    expect(calculator.multiply(2, 2)).toBe(4);
})