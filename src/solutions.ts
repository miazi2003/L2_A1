// Problem 1 
const filterEvenNumbers = (arrayOfNumbers: number[]) => {
  return arrayOfNumbers.filter(num => num % 2 === 0)
}

filterEvenNumbers([1,2,3,4,5,6])

// Problem 2
const reverseString = (param: string) => {
  return param.split("").reverse().join("")
}
reverseString("typescript")

// Problem 3 
const checkType = (input: string | number) => {
  if (typeof input === "string") {
    return "Input Is String"
  } else {
    return "Input Is Number"
  }
}

checkType("Hello")
checkType(123)
// Problem 4
const getProperty = <T, K extends keyof T>(property: T, value: K): T[K] => {
  return property[value]
}

const user = { id: 123, name: "John Doe", age: 21 }

getProperty(user, "name")


// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isRead?: boolean;
}

const toggleReadStatus = (book: Book) => {
  return {
    ...book,
    isRead: !book.isRead
  }
}

const myBook = {
  title: "Typescript Guide",
  author: "Jane Doe",
  publishedYear: 2024
}

toggleReadStatus(myBook)

// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age)
    this.grade = grade
  }

  getDetails() {
    return `Name : ${this.name} , Age : ${this.age} , Grade : ${this.grade}`
  }
}

const student = new Student("Alice", 20, "A")
 student.getDetails()


// Problem 7
const getIntersection = (array1: number[], array2: number[]) => {
  let intersection: number[] = []

  for (let item of array1) {
    if (array2.includes(item)) {
      intersection.push(item)
    }
  }

  return intersection
}

getIntersection([1,2,3,4,5] , [3,4,5,6,7])