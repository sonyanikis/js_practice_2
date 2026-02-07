
// Создай **массив объектов**, где каждый объект описывает товар в интернет-магазине:

// - `name` название товара
// - `price` цена
// - `category` категория

// Напиши функцию `getTotalPriceByCategory(category)`, которая:

// - Принимает **название категории**.
// - Возвращает **суммарную цену** всех товаров из этой категории.

// Используй методы массивов и объекты

let catalog = [
    {
        name: "шоколад",
        price: 150,
        category: "сладкое",
    },
    {
        name: "печенье",
        price: 85,
        category: "сладкое",
    },
    {
        name: "мармелад",
        price: 120,
        category: "сладкое",
    },
    {
        name: "хлеб",
        price: 45,
        category: "выпечка",
    },
    {
        name: "булочка",
        price: 35,
        category: "выпечка",
    },
    {
        name: "йогурт",
        price: 65,
        category: "молочное",
    },
    {
        name: "сыр",
        price: 350,
        category: "молочное",
    }
]

function getTotalPriceByCategory(category) {
    let sum = 0;
    for (item of catalog) {
        if (item.category == category) {
            sum += item.price;
        }
    }
    return sum;
}

console.log(getTotalPriceByCategory("сладкое"));
console.log(getTotalPriceByCategory("выпечка"));
