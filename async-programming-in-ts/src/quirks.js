// Run from src/ with:
//  node quirks.js

console.log('[] + [] -> ', [] + []);
console.log('[] + {} -> ', [] + {});
console.log('"5" + 3 -> ', '5' + 3);
console.log('"5" - 3 -> ', '5' - 3);
console.log('true + true -> ', true + true);
console.log();
console.log('NaN === NaN -> ', NaN === NaN);
console.log('null == undefined -> ', null == undefined);
console.log('null === undefined -> ', null === undefined);
console.log('0 == "0" -> ', 0 == "0");
console.log('0 == "" -> ', 0 == "");
console.log('"0" == "" -> ', "0" == "");
console.log('[] == ![] -> ', [] == ![]);
console.log();
console.log('0.1 + 0.2 -> ', 0.1 + 0.2);
console.log('typeof NaN -> ', typeof NaN);
console.log('Math.max() -> ', Math.max());
console.log('Math.min() -> ', Math.min());
console.log('9999999999999999 -> ', 9999999999999999);
console.log();
console.log('typeof null -> ', typeof null);
console.log('typeof function(){} -> ', typeof function(){});
console.log('typeof [] -> ', typeof []);
console.log('typeof undeclaredVariable -> ', typeof undeclaredVariable);
console.log();
console.log('[1, 2, 3] + [4, 5, 6] -> ', [1, 2, 3] + [4, 5, 6]);
console.log('Array(3) -> ', Array(3));
console.log('Array(3).length -> ', Array(3).length);
console.log('[1, 2, 10].sort() -> ', [1, 2, 10].sort());
console.log();
