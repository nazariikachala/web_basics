console.log("=== LEC_ARRAYS. Завдання 1 ===");

function maxSubArray(arr) {
    if (arr.length === 0) {
        return null;
    }

    var maxSum = arr[0];
    var currentSum = arr[0];

    var start = 0;
    var end = 0;
    var tempStart = 0;

    for (var i = 1; i < arr.length; i++) {
        if (currentSum + arr[i] < arr[i]) {
            currentSum = arr[i];
            tempStart = i;
        } else {
            currentSum += arr[i];
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
            start = tempStart;
            end = i;
        }
    }

    return {
        subArray: arr.slice(start, end + 1),
        sum: maxSum
    };
}

var array = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
var maxResult = maxSubArray(array);

console.log("Початковий масив:", array);
console.log("Підмасив:", maxResult.subArray);
console.log("Максимальна сума:", maxResult.sum);

console.log("=== LEC_ARRAYS. Завдання 2 ===");

function sumLongNumbers(a, b) {
    var i = a.length - 1;
    var j = b.length - 1;

    var carry = 0;
    var result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
        var digitA = i >= 0 ? Number(a[i]) : 0;
        var digitB = j >= 0 ? Number(b[j]) : 0;

        var sum = digitA + digitB + carry;

        result = (sum % 10) + result;
        carry = Math.floor(sum / 10);

        i--;
        j--;
    }

    return result;
}

var longNumber1 = "999999999999999999999999999999";
var longNumber2 = "123456789012345678901234567890";

console.log("Перше число:", longNumber1);
console.log("Друге число:", longNumber2);
console.log("Сума:", sumLongNumbers(longNumber1, longNumber2));

console.log("=== LEC_ARRAYS. Завдання 3 ===");

function arrayDifference(arr1, arr2) {
    var secondArray = arr2.slice();
    var result = [];

    for (var i = 0; i < arr1.length; i++) {
        var index = secondArray.indexOf(arr1[i]);

        if (index !== -1) {
            secondArray.splice(index, 1);
        } else {
            result.push(arr1[i]);
        }
    }

    return result;
}

var array1 = [1, 2, 2, 3, 3, 3, 4, 5];
var array2 = [2, 3, 3, 5];

console.log("Перший масив:", array1);
console.log("Другий масив:", array2);
console.log("Різниця:", arrayDifference(array1, array2));