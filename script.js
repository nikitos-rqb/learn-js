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
*/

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