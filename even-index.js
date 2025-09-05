// if the length of array element is even, then they will be stored in a new array.

const getEvenElement = (friends) => {
  let evenLengthFriends = [];
  for (const friend of friends) {
    if (friend.length % 2 === 0) {
      evenLengthFriends.push(friend);
    }
  }
  return evenLengthFriends;
};
const friends = ["A", "AB", "ABC", "ABCD", "RAHAT", "GET", "READY", "IamEvenN"];
console.log(getEvenElement(friends));
