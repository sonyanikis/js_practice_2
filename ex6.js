// ### Преобразовать массив в объект

// Дан массив `array`, нужно на его основе создать новый объект, у которого ключами будут строки из поля `name`, а значениями из поля `value`

// ```jsx
// const array = [
//     { name: 'width', value: 123 },
//     { name: 'height', value: 222 }
//     ];
// // {width: 123, height: 222} - должно получиться из массива выше


const array = [
    { name: 'width', value: 123 },
    { name: 'height', value: 222 }
    ];


function makeObj(array) {
    let obj = {};
    for (item of array) {
        obj[item.name] = item.value;
    }
    return obj;
}

console.log(makeObj(array));