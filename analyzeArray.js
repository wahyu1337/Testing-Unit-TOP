function analyzeArray (nums) {
    // if not an aray
    if (!nums.length) return null;

    return {
        average: nums.reduce((acc, val) => acc + val, 0) / nums.length,
        min: Math.min(...nums),
        max: Math.max(...nums),
        length: nums.length
    }
}

module.exports =  analyzeArray;