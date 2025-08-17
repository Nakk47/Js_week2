let fruits = ['apple', 'banana'];
fruits.push('mango');
let removedFruit = fruits.pop();
console.log("after pop : ", removedFruit)


let colors = ['red', 'green'];
colors.unshift('gray', 'blue')
console.log('after add ', colors)

fruits = ['apple', 'banana', 'orange'];
console.log(fruits.join(' - '))

let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 3, 99, 100, 101);
console.log('after splice:', numbers)
console.log(numbers)

let arr1 = ['banana', 'apple'];
let arr2 = ['mango', 'pear'];
let allarray = arr1.concat(arr2)
console.log(allarray);
allarray.sort();
console.log(allarray);

let nested = [1, [2, [3, 4]], 5, [6, 7]];
let flated = nested.flat(2);
console.log(flated)
nested.reverse();
console.log(nested)