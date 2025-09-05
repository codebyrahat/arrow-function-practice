const getAvgOfSquareElement = (numbers) => {
  let sum = 0;
  for (const number of numbers) {
    const sqNumber = number * number;
    sum = sum + sqNumber;
  }
  const avg = sum / numbers.length;
  return avg;
};
const numbers = [1, 2, 3, 4, 5];
const getAvg = getAvgOfSquareElement(numbers);
console.log(getAvg);
