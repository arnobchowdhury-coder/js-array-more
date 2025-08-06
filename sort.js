// sort(compareFn?: (a: T, b: T) => number): this;
// 1. Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.

const numbers = [6, 1, 8, 2, 3, 5];
// console.log(numbers);
numbers.sort(); //Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
// console.log(numbers);

const friends = ['sakib', 'rakib', 'akib', 'bakib', 'nokib'];
friends.sort();
// console.log(friends);

const ages = [1, 3, 5, 100, 14, 16, 17, 20];
// ages.sort();
// console.log(ages);

//ascending(ছোট থেকে বড়)
const sorted_ages = ages.sort(function (a, b) { return a - b });
console.log(sorted_ages);///output:[1,  3,  5,  14, 16, 17, 20, 100];
   

//descending(বড় থেকে ছোট)
const sorted_ages_desc = ages.sort(function (a, b) { return b - a });
console.log(sorted_ages);//output:100, 20, 17, 16,14,  5,  3,  1];