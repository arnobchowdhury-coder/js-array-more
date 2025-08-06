const numbers = [1, 2, 43, 54, 4];
const players = [{}, {}, {}];
const employees = [
  { name: 'Partha', designation: 'Content Creator', salary: 25000 },
  { name: 'Tathoi', designation: 'Accounting Manager', salary: 29000 },
  { name: 'Sadia Khatun', designation: 'Blogger', salary: 40000 }
]


employees[0].name='Arpon';
// console.log(employees);
// console.log(employees[1].designation);

// for (const employee of employees) {
//   console.log(employee.name,employee.salary);
// }

for (const emp of employees) {
  const person = emp;
  const personInfo = person.name + ':' + person.salary;
  console.log(personInfo);
}
