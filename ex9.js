// Given an integer n, return a counter function. This counter function initially returns n and then returns 1 more than the previous value every subsequent time it is called (n, n + 1, n + 2, etc).

let createCounter = function (n) {
    let counter = n;
    return function () {
        return counter++;
    };
};


const counter = createCounter(10)
console.log(counter()); // 10
console.log(counter()) // 11
console.log(counter()) // 12

// Создай функцию createCalculator(), которая возвращает объект с методами:

// add(n) — прибавляет n к текущему результату
// subtract(n) — вычитает n из текущего результата
// getResult() — возвращает текущий результат


function createCalculator() {
    let res = 0;

    return {
        add(n) {
            res += n;
            return res;
        },
        subtract(n) {
            res -= n;
            return res;
        },
        getResult() {
            return res;
        }

    }
}


const calc = createCalculator();
console.log(calc.add(10));      // 10
console.log(calc.add(5));       // 15
console.log(calc.subtract(3));  // 12
console.log(calc.getResult());  // 12


// Создай функцию createLimitedFunction(fn, limit), которая принимает функцию fn и число limit. Она возвращает новую функцию, которая может быть вызвана максимум limit раз. После этого она должна возвращать undefined.
// function sayHello() {
//   return "Hello!";
// }

function sayHello() {
    return "Hello!";
}

function createLimitedFunction(fn, limit) {
    let counter = 0;
    return function () {
        if (limit > counter) {
            counter++;
            return fn();
        } else {
            return undefined;
        }
    }
}


const limitedHello = createLimitedFunction(sayHello, 3);

console.log(limitedHello()); // "Hello!"
console.log(limitedHello()); // "Hello!"
console.log(limitedHello()); // "Hello!"
console.log(limitedHello()); // undefined
console.log(limitedHello()); // undefined


// Создай функцию createFunctionWithHistory(), которая возвращает массив из двух элементов:

// Функция, которая принимает строку и сохраняет её
// Функция, которая возвращает массив всех сохранённых строк


function createFunctionWithHistory() {
    let res = [];
    return [
        function save(str){
            res.push(str);
        },
        function getHistory(){
            return res;
        },
    ]
}

const [save, getHistory] = createFunctionWithHistory();

save("first");
save("second");
console.log(getHistory()); // ["first", "second"]

save("third");
console.log(getHistory()); // ["first", "second", "third"]