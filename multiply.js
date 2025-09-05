// Normal Function
function multiplyResult(x, y, z) {
  const result = x * y * z;
  return result;
}
const mulResult = multiplyResult(2, 2, 2);
console.log(mulResult);

// Arrow Function
const getMulResult = (x, y, z) => x * y * z;
console.log(getMulResult(2, 3, 5));

// Template String
console.log(`
I am a web developer.
I love to code.
I love to eat biriyani.
    `);

// Adding two argument one from user and
// one is default and adding theme
const addDefaultValue = (value1, value2 = 10) => value1 + value2;
console.log(addDefaultValue(10));
