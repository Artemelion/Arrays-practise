// Задание 1 

// №1. Функция принимает массив случайных чисел и выводит его на экран.

function RandomArray(size = 5)
{
    let arr = [];
    for (let i = 0; i < size; i++)
    {
        arr.push(Math.floor(Math.random() * 100)); // 0.0 - 1.0 * 100 
    }
    return arr;
}

function PrintArray(arr)
{
    document.write(arr.join(', '));
}


let myArr = RandomArray(10);

document.write("<h3>Задание 1</h3>");
document.write("<p>Исходный массив: ");
PrintArray(myArr);
document.write("</p>");


// №2. Функция принимает массив и выводит только четные элементы.

function getEvenElements(arr)
{
    let arr2 = [];
    for (let i = 0; i < arr.length; i++)
    {
        if (arr[i] % 2 == 0)
        {
            arr2.push(arr[i]);
        }
    }
    return arr2;
}

function printEvenElements(arr)
{
    document.write(arr.join(', '));
}

let evenArr = getEvenElements(myArr);
document.write("<p>Чётные элементы массива: ");
printEvenElements(evenArr);
document.write("</p>");


// №3. Функция принимает массив и возвращает сумму всех элементов массива.

function sumArray(arr)
{
    let sum = 0;
    for (let i = 0; i < arr.length; i++)
    {
        sum += arr[i];
    }
    return sum;
}

let sum = sumArray(myArr);
document.write("<p>Сумма элементов массива: " + sum + "</p>");


// №4. Функция принимает массив и возвращает его максимальный элемент.

function maxElement(arr)
{
    if (arr.length == 0)
        return undefined;

    let max = arr[0];
    for (let i = 1; i < arr.length; i++)
    {
        if (arr[i] > max)
        {
            max = arr[i];
        }
    }
    return max;
}

let max = maxElement(myArr);
document.write("<p>Максимальный элемент массива: " + max + "</p>");


// №5. Функция добавления нового элемента в массив по указанному индексу.

function addElement(arr, index, value)
{
    if (index < 0 || index > arr.length)
    {
        index = arr.length;
    }

    arr.splice(index, 0, value);

    return arr;
}

addElement(myArr, 2, 999);
document.write("<p>После добавления 999 по индексу 2: ");
PrintArray(myArr);
document.write("</p>");


// №6. Функция удаления элемента из массива по указанному индексу.

function removeElement(arr, index)
{
    if (index < 0 || index >= arr.length)
    {
        return arr;
    }

    arr.splice(index, 1);
    return arr;
}

removeElement(myArr, 4);
document.write("<p>После удаления элемента по индексу 4: ");
PrintArray(myArr);
document.write("</p>");

document.write("<hr>");


// Задание 2

document.write("<h3>Задание 2</h3>");

// создаём второй массив из 5 случайных чисел
let myArr2 = RandomArray(5);

document.write("<p>Первый массив: ");
PrintArray(myArr);
document.write("</p>");

document.write("<p>Второй массив: ");
PrintArray(myArr2);
document.write("</p>");


// №1. Функция принимает 2 массива и возвращает новый массив,
// в котором собраны все элементы из двух массивов без повторений.

function mergeArraysUnique(arr1, arr2)
{
    let result = [];

    for (let i = 0; i < arr1.length; i++)
    {
        if (result.indexOf(arr1[i]) == -1)
        {
            result.push(arr1[i]);
        }
    }

    for (let i = 0; i < arr2.length; i++)
    {
        if (result.indexOf(arr2[i]) == -1)
        {
            result.push(arr2[i]);
        }
    }

    return result;
}

let mergedUnique = mergeArraysUnique(myArr, myArr2);
document.write("<p>Объединение без повторений: ");
PrintArray(mergedUnique);
document.write("</p>");


// №2. Функция принимает 2 массива и возвращает новый массив,
// в котором собраны общие элементы без повторений.

function intersectArrays(arr1, arr2)
{
    let result = [];

    for (let i = 0; i < arr1.length; i++)
    {
        let value = arr1[i];

        if (arr2.indexOf(value) != -1 && result.indexOf(value) == -1)
        {
            result.push(value);
        }
    }

    return result;
}

let common = intersectArrays(myArr, myArr2);
document.write("<p>Общие элементы без повторений: ");
PrintArray(common);
document.write("</p>");


// №3. Функция принимает 2 массива и возвращает новый массив,
// в котором собраны все элементы из первого массива,
// которых нет во втором массиве.

function differenceArrays(arr1, arr2)
{
    let result = [];

    for (let i = 0; i < arr1.length; i++)
    {
        let value = arr1[i];

        if (arr2.indexOf(value) == -1 && result.indexOf(value) == -1)
        {
            result.push(value);
        }
    }

    return result;
}

let diff = differenceArrays(myArr, myArr2);
document.write("<p>Элементы первого массива, которых нет во втором: ");
PrintArray(diff);
document.write("</p>");

document.write("<hr>");


// Задание 3

document.write("<h3>Задание 3</h3>");

let fruits = ["Apple", "Orange", "Banana", "Kiwi", "Mango", "Pear", "Grape"];

fruits.sort();


// №1. Вывод на экран с помощью document.write() в виде списка (ul/li)

function printFruitsList(arr)
{
    document.write("<ul>");
    for (let i = 0; i < arr.length; i++)
    {
        document.write("<li>" + arr[i] + "</li>");
    }
    document.write("</ul>");
}

document.write("<p>Отсортированный список фруктов:</p>");
printFruitsList(fruits);


// №2. Поиск фрукта в массиве (нерегистрозависимый)

function findFruitIndex(arr, fruitName)
{
    let search = fruitName.toLowerCase();

    for (let i = 0; i < arr.length; i++)
    {
        if (arr[i].toLowerCase() == search)
        {
            return i;
        }
    }

    return -1;
}

// пример поиска
let fruitToFind = "banana";
let fruitIndex = findFruitIndex(fruits, fruitToFind);

document.write("<p>Поиск фрукта \"" + fruitToFind + "\": индекс = " + fruitIndex + "</p>");








//////////////////




