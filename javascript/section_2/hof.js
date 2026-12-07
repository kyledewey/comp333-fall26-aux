// arr: array of numbers
// shouldPrint: number => boolean
function printSome(arr, shouldPrint) {
    for (let index = 0; index < arr.length; index++) {
	let element = arr[index];
	if (shouldPrint(element)) {
	    console.log(element);
	}
    }
}

function printGreaterThan(arr, x) {
    printSome(arr,
	      function (e) {
		  return e > x;
	      });			   
}

function printLessThan(arr, x) {
    printSome(arr, (e) => e < x);
}

function printLessThan5(arr) {
    printLessThan(arr, 5);
}

function printLessThan10(arr) {
    printLessThan(arr, 10);
}

// >:  false, false, false; 0
// <:  false, false, true; 1
// >=: false, true, false; 2
// <=: false, true, true; 3
// ==: true, false, false; 4
// !=: true, false, true; 5
// ???: true, true, false; 6
// ???: true, true, true; 7...
//
// two solutions:
// 1.) oops all booleans
// 2.) integer
// function printLessOrGreaterThanOrEqualTo(arr, x, lessThan) {
//     for (let index = 0; index < arr.length; index++) {
// 	let element = arr[index];
// 	if (lessThan && element < x) {
// 	    console.log(element);
// 	} else if (!lessThan && element > x) {
// 	    console.log(element);
// 	}
//     }
// }

// lessThan: true means doing <
//           false means doing >
// function printLessOrGreaterThan(arr, x, lessThan) {
//     for (let index = 0; index < arr.length; index++) {
// 	let element = arr[index];
// 	if (lessThan && element < x) {
// 	    console.log(element);
// 	} else if (!lessThan && element > x) {
// 	    console.log(element);
// 	}
//     }
// }

function callMe(foo) {
    return foo();
}

function indirectIf(bool, a, b) {
    if (bool) {
	return a();
    } else {
	return b();
    }
}

// condition and body are both functions
// which take no parameters
function indirectWhile(condition, body) {
    if (condition()) {
	body();
	indirectWhile(condition, body);
    }
}

// operation: (currentAccumulator, currentElement) =>
//              newAccumulator
function reduce(arr, operation, startingValue) {
    let accumulator = startingValue;
    for (let index = 0; index < arr.length; index++) {
	let element = arr[index];
	accumulator = operation(accumulator, element);
    }
    return accumulator;
}

function add(x, y) {
    let temp = x + y;
    return temp;
}
// add(1, 2);
// add(3, 4);

function sum(arr) {
    return reduce(arr, (a, e) => a + e, 0);
    // let result = 0;
    // for (let index = 0; index < arr.length; index++) {
    // 	let element = arr[index];
    // 	result = result + element;
    // }
    // return result;
}

function product(arr) {
    return reduce(arr, (a, e) => a * e, 1);
    // let result = 1;
    // for (let index = 0; index < arr.length; index++) {
    // 	let element = arr[index];
    // 	result = result * element;
    // }
    // return result;
}

// MONDAY: go over 3 and 4, then OOP in JavaScript
