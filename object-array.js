const players = [{},{},{}]
const employees = [
    {name: 'ashik', designation: 'content writter', salary:25000},
    {name: 'atik', designation: 'developer', salary:29000},
    {name: 'rahim', designation: 'marketer', salary:21000}
]
// console.log(employees[0])  //give index value
// console.log(employees[0].salary)  //give index property value

employees[0].name = 'ashraf';
for(const employee of employees){
    const person = employee.name + ': '+ employee.designation;

    // console.log(employee.salary, employee.designation)
    console.log(person)
}