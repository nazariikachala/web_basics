console.log("=== Унарні оператори ===");

var x = 10;

console.log(+x);       // 10
console.log(-x);       // -10
console.log(++x);      // 11
console.log(--x);      // 10
console.log(!x);       // false
console.log(~x);       // -11
console.log(typeof x); // number
console.log(void x);   // undefined

var obj = { name: "Student" };

console.log(delete obj.name); // true

console.log("=== Бінарні оператори ===");

var x = 10;
var y = 3;

// Арифметичні
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);
console.log(x ** y);

// Порівняння
console.log(x == y);
console.log(x != y);
console.log(x === y);
console.log(x !== y);
console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);

// Логічні
console.log(x > 0 && y > 0);
console.log(x > 0 || y < 0);

// Побітові
console.log(x & y);
console.log(x | y);
console.log(x ^ y);
console.log(x << y);
console.log(x >> y);
console.log(x >>> y);

// Присвоєння
var z = 10;

console.log(z += 5);
console.log(z -= 2);
console.log(z *= 2);
console.log(z /= 2);
console.log(z %= 5);

// Рядковий оператор
console.log("Hello, " + "World!");

// Інші оператори
console.log("name" in { name: "Student" });
console.log([] instanceof Array);

console.log("=== Тернарний оператор ===");

var age = 17;

var result = age >= 18
    ? "Повнолітній"
    : "Неповнолітній";

console.log(result);

console.log("=== Метод concat() ===");

var start = "Нехай завжди ";

var poem = start.concat(
    "буде сонце,\n",
    start, "буде небо,\n",
    start, "буде мама,\n",
    start, "буду я."
);

console.log(poem);
