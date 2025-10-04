const Numbers = [3, 5, 7, 2, 8, -1, 4, 10];

const lowestNumber = Math.min(...Numbers);
console.log("The lowest number is:", lowestNumber);

function findLowestNumber(arr) {
    let lowest = arr[0];
    for (const num of arr) {
        if (num < lowest) {
            lowest = num;
        }

    }
    return lowest;
}

const lowest = findLowestNumber(Numbers);
console.log("The lowest number found by function is:", lowest);





const array1 = [5, 12, 8, 130, 44];
const found = findLowestNumber(array1);
console.log("Lowest number in array1 is:", found);