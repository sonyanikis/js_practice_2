// Задание
// Напишите функцию findEmployee(name, orgTree), которая:

// Принимает имя сотрудника и дерево организации
// Ищет сотрудника рекурсивно
// Возвращает объект сотрудника, если найден
// Возвращает null, если не найден

const company = {
    name: "Иван Петров",
    position: "CEO",
    subordinates: [
        {
            name: "Мария Сидорова",
            position: "CTO",
            subordinates: [
                {
                    name: "Алексей Иванов",
                    position: "Senior Developer",
                    subordinates: []
                },
                {
                    name: "Ольга Смирнова",
                    position: "Junior Developer",
                    subordinates: []
                }
            ]
        },
        {
            name: "Дмитрий Козлов",
            position: "CFO",
            subordinates: [
                {
                    name: "Анна Волкова",
                    position: "Accountant",
                    subordinates: []
                }
            ]
        }
    ]
};

function findEmployee(name, orgTree) {
    if (!orgTree) return null;
    if (orgTree.name === name) return orgTree;
    for (let subord of orgTree.subordinates) {
        let res = findEmployee(name, subord);
        if (res) return res;
    }
    return null;
}

console.log(findEmployee("Анна Волкова", company));


// Задание
// Напишите функцию countAllProducts(category), которая:

// Принимает категорию
// Подсчитывает общее количество товаров в этой категории и во всех подкатегориях рекурсивно
// Возвращает число — общее количество товаров


const catalog = {
    name: "Главная",
    products: 0,  // в главной категории нет товаров
    subcategories: [
        {
            name: "Электроника",
            products: 5,  // 5 товаров в этой категории
            subcategories: [
                {
                    name: "Телефоны",
                    products: 10,
                    subcategories: []
                },
                {
                    name: "Ноутбуки",
                    products: 7,
                    subcategories: []
                }
            ]
        },
        {
            name: "Одежда",
            products: 15,
            subcategories: [
                {
                    name: "Мужская",
                    products: 8,
                    subcategories: []
                },
                {
                    name: "Женская",
                    products: 12,
                    subcategories: []
                }
            ]
        }
    ]
};

function countAllProducts(categories) {
    let sumProducts = categories.products;
        for (let subcat of categories.subcategories) {
            sumProducts += countAllProducts(subcat);
        }
            return sumProducts;
    }

console.log(countAllProducts(catalog));