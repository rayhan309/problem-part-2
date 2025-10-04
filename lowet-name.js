const friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

// const lowerFriends = friends.map(friend => friend.toUpperCase());
// console.log(lowerFriends);-------------------------------------------------------uppercase


function findLowestName(arr) {
    let lowest = arr[0];
    for (const name of arr) {
        if (name.length < lowest.length) {
            lowest = name;
        }
    }
    return lowest;
}

const lowestName = findLowestName(friends);
console.log("The lowest name found by function is:", lowestName);