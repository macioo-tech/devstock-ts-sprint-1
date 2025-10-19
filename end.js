// listToDict
// map
// filter
// reduce
// Example for cars
var cars = {
    modelS: { brand: "Tesla", color: "white", price: 79999 },
    corolla: { brand: "Toyota", color: "silver", price: 20000 },
    mustang: { brand: "Ford", color: "red", price: 45000 },
    civic: { brand: "Honda", color: "blue", price: 22000 },
    model3: { brand: "Tesla", color: "black", price: 39999 },
    beetle: { brand: "Volkswagen", color: "yellow", price: 18000 },
};
// Example for students
var students = {
    alice: { age: 20, major: "Computer Science", gpa: 3.8 },
    bob: { age: 19, major: "Mathematics", gpa: 3.2 },
    charlie: { age: 21, major: "History", gpa: 3.5 },
    diana: { age: 22, major: "Biology", gpa: 3.9 },
    eric: { age: 20, major: "Psychology", gpa: 3.6 },
    fiona: { age: 19, major: "Literature", gpa: 3.4 },
};
// Array.prototype.map, but for Dict
// function mapDict(...args: any[]): any {}
function mapDict(dict, fn) {
    var result = {};
    Object.keys(dict).forEach(function (key) { return (result[key] = fn(dict[key], key)); });
    return result;
}
// TEST => mapDict — przekszyałć modele samochodów w dowolny string
var mapCars = mapDict(cars, function (val, key) { return "".concat(val.brand, " has color ").concat(val.color, " and price ").concat(val.price); });
console.log("mapDict on cars:", mapCars);
// Array.prototype.filter, but for Dict
// function filterDict(...args: any[]): any {}
function filterDict(dict, fn) {
    var result = {};
    Object.keys(dict).forEach(function (key) {
        if (fn(dict[key], key)) {
            result[key] = dict[key];
        }
    });
    return result;
}
// TEST => filterDict — przefiltruj strudentow w wieku > 20
var filterStudents = filterDict(students, function (val) { return val.age > 20; });
console.log("filterDict students with age > 20:", filterStudents);
// Array.prototype.reduce, but for Dict
// function reduceDict(...args: any[]): any {}
function reduceDict(dict, fn, initialValue) {
    var result = initialValue;
    Object.keys(dict).forEach(function (key) {
        result = fn(result, dict[key], key);
    });
    return result;
}
// TEST => reduceDict — zsumuj ceny samochodów
var totalPrice = reduceDict(cars, function (sum, car) { return sum + car.price; }, 0);
console.log("reduceDict cars price:", totalPrice);
