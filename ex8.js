// ### Сумма всех значений объекта

// Дан объект с числовыми значениями:

// ```jsx
// const salaries = {
//   Alice: 500,
//   Bob: 700,
//   Charlie: 300
// };
// ```

// Напиши функцию `getTotalSalary(obj)`, которая вернёт сумму всех зарплат.

const salaries = {
  Alice: 500,
  Bob: 700,
  Charlie: 300
};

function getTotalSalary(obj) {
    let sum = 0;
    for (let key in obj) {
        sum += obj[key];
    }
    return sum;
}

console.log(getTotalSalary(salaries));