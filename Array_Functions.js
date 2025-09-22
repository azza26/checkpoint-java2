function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

function sumArray(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
}

function filterArray(arr, condition) {
    return arr.filter(condition);
}