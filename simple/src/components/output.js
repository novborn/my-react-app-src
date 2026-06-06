



const name = "John";
console.log(name);

9. Rest parameter

function sum(...nums) {
 return nums.reduce((a, b) => a + b);
}

console.log(sum(1, 2, 3));
Output?

10. Destructuring
const [a, b] = [10, 20];
console.log(a, b);
Output?

11. Object destructuring
const user = { name: "Sam", age: 20 };
const { name, age } = user;

console.log(name);
Output?

12. Template literals
const name = "John";
console.log(`Hello ${name}`);
Output?

13. Default parameter
function greet(name = "Guest") {
 return name;
}

console.log(greet());
Output?

14. Promise
Promise.resolve().then(() => console.log("Promise"));

console.log("JS");
Output?

15. Async/Await
async function test() {
 return 5;
}

test().then(console.log);
Output?

16. Array map
const arr = [1, 2, 3];

const result = arr.map(x => x * 2);

console.log(result);
Output?

17. filter()
const arr = [1, 2, 3, 4];

console.log(arr.filter(x => x % 2 === 0));
Output?

18. reduce()
const arr = [1, 2, 3];

console.log(arr.reduce((a, b) => a + b));
Output?

19. Optional chaining
const user = {};

console.log(user?.profile?.name);
Output?

20. Nullish coalescing
console.log(null ?? "default");
console.log(false ?? "default");
Output?

21. Short-circuit
console.log(0 || "Hello");
console.log(0 ?? "Hello");
Output?

22. Array copy
const a = [1, 2];
const b = a;

b.push(3);

console.log(a);
Output?

23. Shallow copy
const a = [1, 2];
const b = [...a];

b.push(3);

console.log(a);
console.log(b);
Output?

24. Object keys
const obj = { a: 1, b: 2 };

console.log(Object.keys(obj));
Output?

25. typeof null
console.log(typeof null);
Output?

26. NaN
console.log(typeof NaN);
Output?

27. Equality
console.log([] == false);
Output?

28. Strict equality
console.log([] === false);
Output?

29. setTimeout
console.log("Start");

setTimeout(() => {
 console.log("Timeout");
}, 0);

console.log("End");
Output?

30. Promise vs setTimeout
setTimeout(() => console.log("Timeout"));

Promise.resolve().then(() => console.log("Promise"));

console.log("End");
Output?

31. Class
class Person {
 constructor(name) {
   this.name = name;
 }
}

const p = new Person("John");

console.log(p.name);
Output?

32. Inheritance
class Animal {
 sound() {
   console.log("Animal");
 }
}

class Dog extends Animal {}

new Dog().sound();
Output?

33. this keyword
function show() {
 console.log(this);
}

show();
Output?

34. bind()
const obj = {
 name: "JS"
};

function show() {
 console.log(this.name);
}

const result = show.bind(obj);

result();
Output?

35. call()
function greet(city) {
 console.log(this.name, city);
}

greet.call({ name: "John" }, "Delhi");
Output?

36. apply()
function greet(city) {
 console.log(this.name, city);
}

greet.apply({ name: "John" }, ["Mumbai"]);
Output?

37. Array includes
console.log([1, 2, 3].includes(2));
Output?

38. find()
const arr = [1, 2, 3, 4];

console.log(arr.find(x => x > 2));
Output?

39. findIndex()
const arr = [1, 2, 3, 4];

console.log(arr.findIndex(x => x > 2));
Output?

40. Object.entries()
const obj = { a: 1, b: 2 };

console.log(Object.entries(obj));
Output?

41. Freeze object
const obj = Object.freeze({ a: 1 });

obj.a = 5;

console.log(obj.a);
Output?

42. Seal object
const obj = Object.seal({ a: 1 });

obj.a = 2;
delete obj.a;

console.log(obj);
Output?

43. Promise chaining
Promise.resolve(1)
 .then(x => x + 1)
 .then(x => console.log(x));
Output?


45. Symbol
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
Output?

46. Set
const set = new Set([1, 2, 2, 3]);

console.log(set);
Output?

47. Map
const map = new Map();

map.set("a", 1);

console.log(map.get("a"));
Output?

48. Array flat
const arr = [1, [2, [3]]];

console.log(arr.flat(2));
Output?

49. Promise.all
Promise.all([
 Promise.resolve(1),
 Promise.resolve(2)
]).then(console.log);
Output?

50. Closure
function outer() {
 let count = 0;

 return function inner() {
   count++;
   console.log(count);
 };
}

const fn = outer();

fn();
fn();
Output?
give 50 more
50 More Coding / Output-Based ES6 JavaScript Questions (51–100)
51. Array destructuring skip values
const [a, , b] = [1, 2, 3];

console.log(a, b);
Output?

52. Swapping variables
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b);
Output?

53. Nested destructuring
const user = {
 address: {
   city: "Delhi"
 }
};

const {
 address: { city }
} = user;

console.log(city);
Output?

54. Spread in object
const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 };

console.log(obj2);
Output?

55. Duplicate object keys
const obj = {
 a: 1,
 a: 2
};

console.log(obj.a);
Output?

56. Array reference
const arr1 = [1, 2];
const arr2 = arr1;

arr2[0] = 99;

console.log(arr1);
Output?

57. Object reference
const a = { x: 1 };
const b = a;

b.x = 10;

console.log(a.x);
Output?

58. typeof array
console.log(typeof []);
Output?

59. Array.isArray
console.log(Array.isArray([]));
Output?

60. parseInt weird case
console.log(parseInt("10+2"));
Output?

61. parseFloat
console.log(parseFloat("10.5abc"));
Output?

62. Number conversion
console.log(Number("123"));
console.log(Number("123abc"));
Output?

63. Boolean conversion
console.log(Boolean(""));
console.log(Boolean(" "));
Output?

64. Double NOT
console.log(!!"Hello");
console.log(!!0);
Output?

65. String to array
console.log([..."JavaScript"]);
Output?

66. Array fill
const arr = new Array(3).fill(5);

console.log(arr);
Output?

67. Array from
console.log(Array.from("ABC"));
Output?

68. Object shorthand
const name = "John";

const user = { name };

console.log(user);
Output?

69. Computed property
const key = "age";

const obj = {
 [key]: 25
};

console.log(obj.age);
Output?

70. Optional chaining method
const obj = {};

console.log(obj.sayHi?.());
Output?

71. Nullish vs OR
console.log("" || "Default");
console.log("" ?? "Default");
Output?

72. Promise resolve
const p = Promise.resolve("Done");

p.then(console.log);
Output?

73. Promise reject
Promise.reject("Error")
 .catch(err => console.log(err));
Output?

74. Finally
Promise.resolve("Success")
 .finally(() => console.log("Finally"));
Output?

75. Chained promises
Promise.resolve(5)
 .then(num => num * 2)
 .then(num => num + 1)
 .then(console.log);
Output?

76. async return
async function test() {
 return "Hello";
}

console.log(test());
Output?

77. await example
async function demo() {
 const val = await Promise.resolve(10);
 console.log(val);
}

demo();
Output?

78. setTimeout loop
for (var i = 1; i <= 3; i++) {
 setTimeout(() => console.log(i), 100);
}
Output?

79. setTimeout with let
for (let i = 1; i <= 3; i++) {
 setTimeout(() => console.log(i), 100);
}
Output?

80. Closure in loop fix
for (var i = 1; i <= 3; i++) {
 ((x) => {
   setTimeout(() => console.log(x), 100);
 })(i);
}
Output?

81. Class method
class User {
 say() {
   return "Hello";
 }
}

const u = new User();

console.log(u.say());
Output?

82. Static method
class Test {
 static show() {
   return "Static";
 }
}

console.log(Test.show());
Output?

83. Getter
class User {
 get name() {
   return "John";
 }
}

const u = new User();

console.log(u.name);
Output?

84. Setter
class User {
 set name(val) {
   this._name = val;
 }
}

const u = new User();

u.name = "Sam";

console.log(u._name);
Output?

85. Symbol uniqueness
const s1 = Symbol();
const s2 = Symbol();

console.log(s1 === s2);
Output?

86. Set unique values
const arr = [1, 2, 2, 3];

console.log([...new Set(arr)]);
Output?

87. WeakMap
const wm = new WeakMap();

const obj = {};

wm.set(obj, "Hello");

console.log(wm.get(obj));
Output?

88. Map size
const map = new Map();

map.set("a", 1);
map.set("b", 2);

console.log(map.size);
Output?

89. includes()
console.log("JavaScript".includes("Script"));
Output?

90. startsWith()
console.log("JavaScript".startsWith("Java"));
Output?

91. endsWith()
console.log("JavaScript".endsWith("Script"));
Output?

92. padStart()
console.log("5".padStart(3, "0"));
Output?

93. trim()
console.log("  JS  ".trim());
Output?

94. Object.values()
const obj = { a: 1, b: 2 };

console.log(Object.values(obj));
Output?

95. Array some()
const arr = [1, 2, 3];

console.log(arr.some(x => x > 2));
Output?

96. Array every()
const arr = [1, 2, 3];

console.log(arr.every(x => x > 0));
Output?

97. flatMap()
const arr = [1, 2, 3];

console.log(arr.flatMap(x => [x, x * 2]));
Output?

98. Promise.allSettled
Promise.allSettled([
 Promise.resolve("OK"),
 Promise.reject("Fail")
]).then(console.log);
Output?

99. Promise.race
Promise.race([
 new Promise(res => setTimeout(() => res(1), 100)),
 new Promise(res => setTimeout(() => res(2), 50))
]).then(console.log);
Output?

100. Generator function
function* gen() {
 yield 1;
 yield 2;
}

const g = gen();

console.log(g.next().value);
console.log(g.next().value);
Output?

