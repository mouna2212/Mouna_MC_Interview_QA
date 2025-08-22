// Problem - 2: With a single integer as the input, generate the following until 
// a = x[series of numbers as shown in below examples]

// Output: (examples)
// 1) input a = 1, then output: 1
// 2) input a = 2, then output: 1, 3
// 3) input a = 3, then output: 1, 3, 5
// 4) input a = 4, then output: 1, 3, 5, 7
//     .
//     .
//     5) input a = x, then output: 1, 3, 5, 7, .......

function generateOddSeries(a) {
    let result = [];
    for (let i = 0; i < a; i++) {
        result.push(2 * i + 1);  // formula for odd numbers
    }
    return result.join(", "); // return as comma-separated string
}

// Example usage:
console.log("Input: 1 → Output:", generateOddSeries(1)); // 1
console.log("Input: 2 → Output:", generateOddSeries(2)); // 1, 3
console.log("Input: 3 → Output:", generateOddSeries(3)); // 1, 3, 5
console.log("Input: 4 → Output:", generateOddSeries(4)); // 1, 3, 5, 7
console.log("Input: 6 → Output:", generateOddSeries(6)); // 1, 3, 5, 7, 9, 11

// Another Approach
function generateOddSeries(a) {
    return Array.from({ length: a }, (_, i) => 2 * i + 1).join(", ");
}

// Example usage:
console.log(generateOddSeries(5)); // 1, 3, 5, 7, 9
console.log(generateOddSeries(7)); // 1, 3, 5, 7, 9, 11, 13
