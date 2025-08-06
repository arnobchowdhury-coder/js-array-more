/**
 * 1. const ---> value not going to change
 * 2. let ----> value might change
 * 3. var ----> should not use (unless exceptional cases)
 */

const price = 1500; //number
//console.log(price);
const name = 'Mohamaad jonayed'; //string
const isPoor = true; //boolean
const friends = ['Jonu', 'Arpon', 'Jitu', 'Ankon'];
const student = { class: 12, name: 'tomi khan', age: 17, address: 'nobo gram' };

//Condition
if (price > 1000) {
  console.log('too expensive.not for me');
}
else if (price > 500) {
  console.log('my budget is only 400');
}
else {
  console.log('within my budget');
}

//loop
let pushUp = 0;
while (pushUp < 10) {
  console.log('push up',pushUp);
  //pushUp = pushUp + 1;
  // pushUp += 1;
  pushUp++;
}

//for
for (let i = 1; i < 10; i++){
  console.log(i);
}