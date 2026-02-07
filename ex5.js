// ### Копирование объекта

// Создай функцию `deepClone(obj)`, которая:

// - Принимает на вход **объект**, содержащий вложенные объекты и массивы
// - Возвращает **глубокую копию** объекта, не связанную с оригиналом по ссылке

// Проверь, что изменения в копии **не влияют** на оригинал

const user = {
  name: "Анна",
  age: 28,
  address: {
    city: "Москва",
    street: "Ленина",
    house: 15
  },
  hobbies: ["чтение", "спорт", "музыка"],
  social: {
    vk: "anna_vk",
    instagram: "anna_insta"
  }
};

function deepClone(obj) {
    if (typeof obj !== 'object') return obj;
    let copeObj = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        copeObj[key] = deepClone(obj[key]);
    }
    return copeObj;
}

console.log(user);
let userCopy = deepClone(user);
userCopy.name = "Катя"
console.log(userCopy);

