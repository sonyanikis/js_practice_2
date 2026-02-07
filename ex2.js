// ### Список пользователей

// Создай функцию `findUserById(users, id)`, которая:

// - Принимает **массив объектов-пользователей**.
// - Каждый пользователь содержит `id`, `name`, `email`.
// - Возвращает пользователя с нужным `id`.

// Проверь, что если пользователя с таким id нет функция возвращает `null`.


let userArray = [
    {
        id: 1,
        name: "Vika",
        email: "vika@gmail.com",
    },
    {
        id: 2,
        name: "Алексей",
        email: "alex@mail.ru",
    },
    {
        id: 3,
        name: "Мария",
        email: "maria@yandex.ru",
    },
    {
        id: 4,
        name: "Дмитрий",
        email: "dmitry@gmail.com",
    },
    {
        id: 5,
        name: "Анна",
        email: "anna@outlook.com",
    },
    {
        id: 6,
        name: "Игорь",
        email: "igor@mail.ru",
    },
    {
        id: 7,
        name: "Елена",
        email: "elena@gmail.com",
    },
]

function findUserById(userArray, id) {
    for (item of userArray) {
        if (item.id == id) {
            return item;
        } else {
            return null;
        }
    }
}

console.log(findUserById(userArray, 1));