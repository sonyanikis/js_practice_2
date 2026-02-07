// ### Библиотека книг

// Создай структуру данных — **массив книг**, где каждая книга это объект:

// - `title`
// - `author`
// - `genres` массив жанров
// - `isRead` булево значение

// Реализуй следующие функции:

// 1. `getBooksByGenre(genre)` возвращает список книг, содержащих нужный жанр.
// 2. `markAsRead(title)` находит книгу по названию и ставит `isRead = true`.

let books = [
    {
        title: "Мастер и Маргарита",
        author: "Михаил Булгаков",
        genres: ["фантастика", "роман", "сатира"],
        isRead: false
    },
    {
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        genres: ["классика", "психологический роман", "детектив"],
        isRead: false
    },
    {
        title: "1984",
        author: "Джордж Оруэлл",
        genres: ["антиутопия", "фантастика", "политика"],
        isRead: false
    },
    {
        title: "Гарри Поттер и философский камень",
        author: "Джоан Роулинг",
        genres: ["фэнтези", "приключения", "детская литература"],
        isRead: false
    },
    {
        title: "Война и мир",
        author: "Лев Толстой",
        genres: ["классика", "исторический роман", "эпопея"],
        isRead: false
    },
]

function getBooksByGenre(genre) {
    let res = books.filter(function (element) {
        if (element.genres.includes(genre)) {
            return true;
        }
    })
    return res;
}

console.log(getBooksByGenre("классика"));

// длинный вариант.
// function markAsRead(title) {
//     books.find(function(element) {
//         if (element.title === title) {
//             element.isRead = true;
//         }
//     })
// }

function markAsRead(titile) {
    let book = books.find(element => element.title === titile);
    if (book) {
        book.isRead = true;
    }
}

markAsRead("Война и мир");
console.log(books[4]);
