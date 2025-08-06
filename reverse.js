const numbers = [1, 2, 3, 4, 5];
//reverse     = [5, 4, 3, 2, 1];

const reversed = [];
for (let i = 0; i < numbers.length; i++){
  // console.log(numbers[i]);
  // reversed.unshift(numbers[i]); //Returns the index of the first occurrence of a value in an array, or -1 if it is not present.
}

// for (let i = numbers.length - 1; i >= 0; i--){
//   reversed.push(numbers[i]);   //This method returns a new array without modifying any existing arrays.
// }

// for (const num of numbers) {
//   reversed.unshift(num);
// }

console.log(numbers);
const result=numbers.reverse(); //Removes the first element from an array and returns it.If the array is empty, undefined is returned and the array is not modified.
console.log(numbers);
console.log(result);

// console.log(reversed);