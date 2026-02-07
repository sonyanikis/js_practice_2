

// ### Что будет в консоли #4

// Дан массив товаров. У каждого товара есть поля: `name` и `category`

// ```jsx
// const products = [
//   { name: "Phone", category: "Electronics" },
//   { name: "TV", category: "Electronics" },
//   { name: "Jeans", category: "Clothing" },
//   { name: "T-shirt", category: "Clothing" },
//   { name: "Blender", category: "Home" }
// ];
// ```

// Напиши функцию `countByCategory(products)`, которая возвращает объект вида:

// ```jsx
// {
//   Electronics: 2,
//   Clothing: 2,
//   Home: 1
// }
// ```

const products = [
  { name: "Phone", category: "Electronics" },
  { name: "TV", category: "Electronics" },
  { name: "Jeans", category: "Clothing" },
  { name: "T-shirt", category: "Clothing" },
  { name: "Blender", category: "Home" }
];

function countByCategory(products) {
    let res = {};
    for (item of products) {
        if (!(item.category in res)) {
            res[item.category] = 1;
        } else {
            res[item.category] += 1;
        }
    }
    return res;
}

console.log(countByCategory(products));