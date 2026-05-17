function analyzeArray ([...numbers]) {
    const object = {
        average: () => {
            return number.reduce((acc, current) => acc + current, 0) / number.length;
        },
        min: () => {
            return number.reduce((a, b) => Math.min(a, b))
        },
        max: () => {
            return number.reduce((a, b) => Math.max(a,b ))
        },
        length: () => {
            return number.find((length) => number.length);
        }
    }
}

module.exports = analyzeArray;