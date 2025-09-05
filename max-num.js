// An arrow function to combine two separate array
// in a new array and then find the max num from this array
const arr1 = [23, 44, 55, 66, 77];
const arr2 = [32, 43, 22, 76, 100, 200];

const getMaxNum = (a1, a2) => {
  const combineArray = [...a1, ...a2];
  const maxNum = Math.max(...combineArray);
  return maxNum;
};
console.log(getMaxNum(arr1, arr2));
