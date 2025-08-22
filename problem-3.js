// Problem - 3(as given in your question)
// With a single integer as the input, generate the following until a = x

// Examples
// input a = 1 → output: 1
// input a = 2 → output: 1
// input a = 3 → output: 1, 3, 5
// input a = 4 → output: 1, 3, 5
// input a = 5 → output: 1, 3, 5, 7, 9
// input a = 6 → output: 1, 3, 5, 7, 9

function generateOddSeriesProblem3(a) {
    let count = (a % 2 === 0) ? a - 1 : a;  // if even, reduce by 1
    let result = [];

    for (let i = 0; i < count; i++) {
        result.push(2 * i + 1);
    }

    return result.join(", ");
}

// Example usage:
console.log("Input: 1 →", generateOddSeriesProblem3(1)); // 1
console.log("Input: 2 →", generateOddSeriesProblem3(2)); // 1
console.log("Input: 3 →", generateOddSeriesProblem3(3)); // 1, 3, 5
console.log("Input: 4 →", generateOddSeriesProblem3(4)); // 1, 3, 5
console.log("Input: 5 →", generateOddSeriesProblem3(5)); // 1, 3, 5, 7, 9
console.log("Input: 6 →", generateOddSeriesProblem3(6)); // 1, 3, 5, 7, 9


// Another Approch
function generateOddSeriesProblem3(a) {
    const count = (a % 2 === 0) ? a - 1 : a;
    return Array.from({ length: count }, (_, i) => 2 * i + 1).join(", ");
}

// Example usage:
console.log("Input: 1 →", generateOddSeriesProblem3(1)); // 1
console.log("Input: 2 →", generateOddSeriesProblem3(2)); // 1
console.log("Input: 3 →", generateOddSeriesProblem3(3)); // 1, 3, 5
console.log("Input: 4 →", generateOddSeriesProblem3(4)); // 1, 3, 5
console.log("Input: 5 →", generateOddSeriesProblem3(5)); // 1, 3, 5, 7, 9
console.log("Input: 6 →", generateOddSeriesProblem3(6)); // 1, 3, 5, 7, 9
