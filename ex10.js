// There is already Array.prototype.flat() in JavaScript (ES2019), which reduces the nesting of Array. Please implement your own.

const arr = [1, [2], [3, [4]]];

function flat(arr, depth = 1) {
    let arr1 = [];
    for (item of arr) {
        if (Array.isArray(item) && depth > 0) {
            arr1.push(...flat(item, depth - 1))
        } else {
            arr1.push(item);
        }
    }
    return arr1;
}

console.log(flat(arr));
// [1, 2, 3, [4]]
console.log(flat(arr, 1));
// [1, 2, 3, [4]]
console.log(flat(arr, 2));
// [1, 2, 3, 4]