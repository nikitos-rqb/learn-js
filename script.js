/*
const width = 22;
const height = 22;
const space = width * height;
const newSpace = space / height;
const volume = 2 ** 3; // = 2 * 2 * 2 - ** = возведение в степень
console.log(volume);

// Строки
const city = 'Minks';
const street = 'Beligiiskaya';
console.log(city + street);

// Присваивание
let age = 18 + 5;
age += 5;
age -= 19;
age *= 5;
age /= 5;
age++; //age = age + 1;
age--; //age = age - 1;
console.log(age);

// Сравнение
const nikitos = 9;
console.log(age == nikitos);

// Порядок 
const isSuited = 100 - 10 > 90 - 5;
console.log(isSuited);

const b = 10 - 5 / 2 * 2;
console.log(b);

let c;
let d;
c = d = 100 + 50;
console.log(c);
console.log(d);


// Типы данных
let a = 5;
let b = 5.6;
console.log(typeof a);

let isAdmin = a > 10;
console.log(typeof isAdmin);

let c;
console.log(typeof c);
c = 5;
console.log(typeof c);

let d = null;
console.log(typeof (d == null));

let e = 'hook';
console.log(typeof e);

// Задача
const payRateUSD = 80;
const projectHours = 40;
const availableHours = (11 - 2) * 5;
console.log('Can i work? ' + (availableHours > projectHours));
console.log('Pay for all work: ' + (payRateUSD * projectHours));


// Шаблонные строки
const projectName = 'Site for shop';
const price = 2000;
const author = 'Barbos';

const template = author + ' ordered ' + projectName + ' ' + price;
console.log(template);

const template2 = `${author} ordered ${projectName} ${price}`;
console.log(template2);

const template3 = 'Project \n' + 'price ' + price + '$';
console.log(template3);

const template4 = `Project
Цена: ${price}$`;
console.log(template4);


// Преобразование
const age = '18';
console.log(Number(age) + 5);
console.log(age * 3);
const userName = 'Vasya';
console.log('Vasya' + 5);
console.log(typeof 'Vasya');
console.log(String(4) + 5);
console.log(Boolean(''));

const a = 2 + '22';
console.log(a - 22);


// true false 
console.log(Boolean(0));
console.log(Boolean(''));
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(Number('xs')));


// if else 
const money = 10;
if (money > 50) {
    console.log('Can buy our product');
} else if (money > 5) {
    console.log(' U can buy little ice-cream');
} else {
    console.log('Dont have balance');
}

console.log('result');

// Задача 


//
const deposit = 10000;
const rate = 0.07
const depositLength = 24;
const houseCost = 13500;

const result = deposit * (1 + rate / 12) ** 24;
if (result > houseCost) {
    console.log(`We accumulated ${result} and We can buy house. Remiander ${result - houseCost}`);
} else {
    console.log(`We accumulated ${result} Cant buy(((`);
}

// Равенства 
const secretNumber = '7';

if (Number(secretNumber) === 7) {
    console.log('True strictly');
}
if (secretNumber == 7) {
    console.log('True not strictly');
}

const q = Number(prompt('Enter a number'));
if (q == 7) {
    console.log('True not strictly');
}

// Switch 
const role = 'manager';
if (role === 'manager') {
    console.log('Welcome');
}
else if (role === 'admin') {
    console.log('Admin');
}
else if (role === 'seo') {
    console.log('SEO');
} else {
    console.log('Who are u?');
}

switch (role) { // сокращение того, что выше
    case 'manager':
        console.log('Welcome');
        break;
    case 'admin':
        console.log('Admin');
        break;
    case 'seo':
        console.log('SEO');
        break;
    default:
        console.log('Who are u?');
}

switch (role) {
    case 'manager':
    case 'admin':
        console.log('Not supervisor');
        break;
    case 'seo':
        console.log('supervisor');
        break;
    default:
        console.log('Who are u?');
}

const num = 1;

switch(true) {
     case num > 0:
     console.log('+');
     break;
     
     case num < 0:
     console.log('-');
     break;

     default:
        console.log('0');
}


// Тернарные 
if (10 > 0) {
    console.log('over 0');
} else {
    console.log('not over 0');
}

const str = 10 > 0 ? 'over 0' : 'not over 0';
console.log(str);

const bmw = 100000;
const ford = 10000;
const budget = 11000;
 
let message = budget > bmw ? 'BMW': 'Ford';
console.log(`i wanna ${message}`);


// Задание 
const result = prompt('Сколько будет 7+ или -15');

if (result === 'Я не робот') {
    console.log('Успех');
} else {
    const resultNum = Number(result);
    switch(resultNum) {
        case 22:
        case -8:
            console.log('Успех');
            break;
        default:
            console.log('Вы робот');
    }
}


// Булевая логика, логическиео операторы
const isAdmin = true;
const canWrite = true;

console.log(`System file ${isAdmin && canWrite}`);
console.log(`Regular file ${isAdmin || canWrite}`);
console.log(`Invert rules admin ${!isAdmin}`);

const isEdited = true;
const isSuperAdmin = true;

console.log(`System file with edited ${isAdmin && canWrite && (!isEdited || isSuperAdmin)}`);


// Операторы с другими типами
console.log('Vasya' || 'Oleg');
console.log(false || 'Oleg');
console.log('Vasya' || false);

console.log('Vasya' && 'Oleg');

let a = 'Dima';
const userName = a || 'Petya';
console.log(userName);

const isAdmin = true;
const filename = isAdmin && 'file.mp4';
console.log(filename);


// Оператор нулевого слияния
let age = 0;
console.log(age || 18);
console.log(age ?? 18); // более безопасное при работе с 0


// Задание
let balance = 200;
let bonusBalance = 920;
let isBanned = false;
let isExist = false;
let isSelling = true;

const canBuy = (balance > 1000 || bonusBalance > 100) 
&& !isBanned
&& !isExist
&& isSelling;

console.log(`Can buy game: ${canBuy ? 'Yes': 'No'}`);


// ФУнкции
function logName(name, surname) {
    console.log(`My name ${name} ${surname}`);
}

logName('Nitika', 'Debichev');



function countDepositSum(depositInUSD, mounth, rate) {
    return depositInUSD * (1 + rate / 12) ** mounth;
}

const example1 = countDepositSum(1000, 24, 0.12);
console.log(example1);

const example2 = countDepositSum(1000, 48, 0.1);
console.log(example2);


// Анонимные функции
function powerOfTwo(num) {
    return num * num;
}
console.log(powerOfTwo(5));

const poft = function(num) {
    return num * num;
}

console.log(poft(6));


// Стрелочные функции
function toPower(num, power) {
    const res = num * power;
    return res;
}
console.log(toPower(2, 22));

const toPowerArrow = (num, power) => num ** power;
console.log(toPowerArrow(2, 3));


// Большое решение заданий

// Задание 1
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="./script.js" defer></script>
</head>

// Задание 2
const name = 'Vova';
let age = 22;
age = 23;


// Задание 3
const name = 'Nikita'
console.log(typeof name);

const telNumber = 24220002;
console.log(typeof telNumber);

const imNotGay = true;
console.log(typeof imNotGay);


// Задание 4
const userName = prompt('Wat ur name?');
alert(`Hello, ${userName}`);


// Задание 5
const name = 'Body';
const age = 12;
console.log(`My name ${name}, me ${age} years`);


// Задание 6
const a = Number(prompt('Say 1 number'));
const b = Number(prompt('Say 2 number'));
const c = a + b;
const d = a / b;
console.log(`${a} + ${b} = ${c}`);
console.log(d);

// Задание 7
const a = 5 < 10;
console.log(a);


// Задание 8
let rating = Number(prompt('What ur rating?'));
if (rating >= 8) {
    console.log('Very good');
} else if (rating >= 6) {
     console.log('Good');
} else {
     console.log('Bad');
}


// Задание 9 - Но тут я что-то запутался
const n = num >= % 2 ? 'Четное': 'Нечетное';


// Задание 10
const numberWeek = Number(prompt('What know days on week, 1 - 7?')); 
if (numberWeek >= 6 || numberWeek >= 7) {
    console.log('Выходной');
} else {
    console.log('Будний');
}

// Задание 11 - Но тут я что-то запутался
const trafficLight = 'Good';
switch (true) {
    case 'good light':
    case 'not bad light':
        console.log('Good');
        break;
}


// Задание 12



// Задание 13 - сделал только а
for (i = 1; i <= 10; ++i) {
    console.log(i);
}


// Задание 14
function space(a, b) {
    return a * b;
}
console.log(space(5, 5));


// Задание 15

//cc


const arr = [4, 1, 5, 7, 9];        // 1. массив (полка с ячейками)

let total = 0;                       // 2. копилка для суммы

for (let i = 0; i < arr.length; i++) { // 3. i = номер ячейки: 0,1,2,3,4
  console.log(arr[i]);               // 4. показываем элемент в ячейке i
  total += arr[i];                   // 5. и кладём его в копилку
}

console.log(total);  

Задача 1 

function getAdultUsers(users) {

    let adultUsers = users.filter(function(user) {

        return user.age > 24;

    })

    return adultUsers

}

let result = getAdultUsers(users);

console.log(result);



Задача 2

function findUserByName(users, name) {

    let userName = users.find(function(user) {

        return user.name === "Ольга";

    })

    return userName;

}

console.log(findUserByName(users, name));



Задача 3

function getUserNames(users) {

    let usersName = users.map(function(user) {

        return user.name;

    })

    return usersName;

}

console.log(getUserNames(users));



Задача 4

function countAvailableProducts(products) {
    let total = 0;
    for (let i = 0; i < products.length; i++) {

        if (products[i].stock > 0) {

            total++;

        }

    }

    return total;

}

console.log(countAvailableProducts(products));
console.log(countAvailableProducts(products));



Задача 5

function getTotalPrice(products) {
    let total = 0;
    for (let i = 0; i < products.length; i++) {

        total += products[i].price ;

    }

    return total;

}

console.log(getTotalPrice(products));



Задача 6

function getTechProductNames(products) {

    let techProductCategory = products.filter(function(product) {

        return product.category === "tech"

    })

    let techProductNames = techProductCategory.map(function(product){

        return product.name

    })

    return techProductNames;

}

console.log(getTechProductNames(products));



Задача 7

function getAvailableExpensiveTechProducts(products) {

    let availableExpensiveTechProduct = products.filter(function(product) {

        return product.category === "tech" && product.stock > 0 && product.price > 500

    })

    let availableExpensiveTechProductNames = availableExpensiveTechProduct.map(function(product) {

        return product.name

    })

    return availableExpensiveTechProductNames;

}

console.log(getAvailableExpensiveTechProducts(products));

Задача 8
function getDiscountedAvailableProducts(products) {
    let availableProducts = products.filter(function(product) {
        return product.stock > 0;
    })
    let discountedAvailableProducts = availableProducts.map(function(product) {
        return {
            name: product.name,
            price: product.price * 0.9
        };
    })
    return discountedAvailableProducts;
}
console.log(getDiscountedAvailableProducts(products));


let prices = [100, 500, 200, 800, 50, 1000];

function getPriceInfo(prices) {
    let result = [];

    for (let price of prices) {
        if (price > 300) {
            result.push(price * 1.1);
        }
    }
    return result;
}

console.log(getPriceInfo(prices));


let four = three.every(function(product) {
        return product.price > 0
    })
    let five = two.includes("Мышь");
*/

