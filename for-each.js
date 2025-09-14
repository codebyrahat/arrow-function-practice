const numbers = [20, 22, 25, 30, 40, 50, 60];
const result = [];
numbers.forEach((num) => {
  if (num > 40) {
    result.push(num);
  }
  return result;
});
console.log(result);
