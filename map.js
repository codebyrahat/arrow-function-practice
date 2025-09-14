const numbers = [10, 20, 30, 40, 50];
const addResult = numbers.map((num) => {
  const mul = num * 2 + 5;
  const div = mul / 5;
  return div;
});
console.log(addResult);
