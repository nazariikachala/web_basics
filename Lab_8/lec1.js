console.log("=== Лекція 1. Завдання 1 ===");

var varString = "Hello, World!";
var varNumber = 25;
var varBoolean = true;
var varObject = { name: "Student", age: 17 };
var varArray = [10, 20, 30];
var varFunction = function () {
    return "Hello!";
};
var varNull = null;
var varUndefined;
var varBigInt = 123456789n;
var varSymbol = Symbol("ID");

console.log(varString, typeof varString);
console.log(varNumber, typeof varNumber);
console.log(varBoolean, typeof varBoolean);
console.log(varObject, typeof varObject);
console.log(varArray, typeof varArray);
console.log(varFunction, typeof varFunction);
console.log(varNull, typeof varNull);
console.log(varUndefined, typeof varUndefined);
console.log(varBigInt, typeof varBigInt);
console.log(varSymbol, typeof varSymbol);

console.log("Масив:", Array.isArray(varArray));

console.log("=== Лекція 1. Завдання 2 ===");

var text = "100";
var number = 200;

console.log("До перетворення:");
console.log(text, typeof text);
console.log(number, typeof number);

text = Number(text);
number = String(number);

console.log("Після перетворення:");
console.log(text, typeof text);
console.log(number, typeof number);

console.log("=== Лекція 1. Завдання 3 ===");

var str = "10";
var num = 10;

console.log(str == num);
console.log(str === num);
console.log(str != num);
console.log(str !== num);

console.log("=== Лекція 1. Завдання 4 ===");

var originalNumber = 12345;
var key = 42;

var encrypted = originalNumber ^ key;
var decrypted = encrypted ^ key;

console.log("Початкове число:", originalNumber);
console.log("Ключ:", key);
console.log("Зашифроване число:", encrypted);
console.log("Розшифроване число:", decrypted);