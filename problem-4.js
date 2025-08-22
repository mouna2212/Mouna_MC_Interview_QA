// Problem - 4: Get the total count of number listed in the dictionary which is multiple of[1, 2, 3, 4, 5, 6, 7, 8, 9]
//     (examples)
// input: [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30]
// Output:
// { 1: 11, 2: 8, 3: 4, 4: 4, 5: 3, 6: 2, 7: 0, 8: 1, 9: 1 }

// Approach-1
function countMultiples(arr) {
    let result = {};
    for (let i = 1; i <= 9; i++) {
        let count = 0;
        for (let num of arr) {
            if (num % i === 0) {
                count++;
            }
        }
        result[i] = count;
    }
    return result;
}

// Example usage:
let input = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
console.log(countMultiples(input));

// Approach-2
function countMultiples(arr) {
    return Object.fromEntries(
        Array.from({ length: 9 }, (_, i) => i + 1)
            .map(divisor => [divisor, arr.filter(num => num % divisor === 0).length])
    );
}

// Example usage:
let input = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
console.log(countMultiples(input));
