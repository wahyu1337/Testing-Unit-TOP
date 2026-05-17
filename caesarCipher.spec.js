const caesarCipher = require("./caesarCipher");

test("shifted with 3 key", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
})

test("shifted with 1 key", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
})

test("shifted with -3 key", () => {
    expect(caesarCipher("abc", -3)).toBe("xyz");
})

test("shifted with -1 key", () => {
    expect(caesarCipher("bcd", -1)).toBe("abc");
})

test("shifted with 3 key", () => {
    expect(caesarCipher("hello world!", 3)).toBe("khoor zruog!");
})

test("shifted with -3 key", () => {
    expect(caesarCipher("khoor zruog!", -3)).toBe("hello world!");
})