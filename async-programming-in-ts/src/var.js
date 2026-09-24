console.log(count);       // undefined, not an error: var is hoisted
var count = 1;

if (true) {
  var count = 2;          // same variable: var ignores block scope
}
console.log(count);       // 2

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 0);  // 3, 3, 3
}
