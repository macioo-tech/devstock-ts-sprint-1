// listToDict
// map
// filter
// reduce

// Example for cars
const cars = {
  modelS: { brand: "Tesla", color: "white", price: 79999 },
  corolla: { brand: "Toyota", color: "silver", price: 20000 },
  mustang: { brand: "Ford", color: "red", price: 45000 },
  civic: { brand: "Honda", color: "blue", price: 22000 },
  model3: { brand: "Tesla", color: "black", price: 39999 },
  beetle: { brand: "Volkswagen", color: "yellow", price: 18000 },
};

// Example for students
const students = {
  alice: { age: 20, major: "Computer Science", gpa: 3.8 },
  bob: { age: 19, major: "Mathematics", gpa: 3.2 },
  charlie: { age: 21, major: "History", gpa: 3.5 },
  diana: { age: 22, major: "Biology", gpa: 3.9 },
  eric: { age: 20, major: "Psychology", gpa: 3.6 },
  fiona: { age: 19, major: "Literature", gpa: 3.4 },
};

interface Dict<T> {
  [k: string]: T;
}

// Array.prototype.map, but for Dict
// function mapDict(...args: any[]): any {}
function mapDict<T, U>(dict: Dict<T>, fn: (value: T, key: string) => U): Dict<U> {
  const result: Dict<U> = {};
  Object.keys(dict).forEach((key) => (result[key] = fn(dict[key], key)));
  return result;
}
// TEST => mapDict — przekszyałć modele samochodów w dowolny string
const mapCars = mapDict(cars, (val, key) => `${val.brand} has color ${val.color} and price ${val.price}`);
console.log("mapDict on cars:", mapCars);

// Array.prototype.filter, but for Dict
// function filterDict(...args: any[]): any {}
function filterDict<T>(dict: Dict<T>, fn: (value: T, key: string) => boolean): Dict<T> {
  const result: Dict<T> = {};
  Object.keys(dict).forEach((key) => {
    if (fn(dict[key], key)) {
      result[key] = dict[key];
    }
  });
  return result;
}
// TEST => filterDict — przefiltruj strudentow w wieku > 20
const filterStudents = filterDict(students, (val) => val.age > 20);
console.log("filterDict students with age > 20:", filterStudents);

// Array.prototype.reduce, but for Dict
// function reduceDict(...args: any[]): any {}
function reduceDict<T, U>(dict: Dict<T>, fn: (accumulator: U, value: T, key: string) => U, initialValue: U): U {
  let result = initialValue;
  Object.keys(dict).forEach((key) => {
    result = fn(result, dict[key], key);
  });
  return result;
}
// TEST => reduceDict — zsumuj ceny samochodów
const totalPrice = reduceDict(cars, (sum, car) => sum + car.price, 0);
console.log("reduceDict cars price:", totalPrice);
