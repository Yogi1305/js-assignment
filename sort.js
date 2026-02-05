class Person {
  constructor(name, age, salary, sex) {
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.sex = sex;
  }

 
  static sort(persons, field, order = "asc") {
    
    const arrCopy = [...persons];

  
    return Person.quickSort(arrCopy, field, order);
  }


  static quickSort(arr, field, order) {
    if (arr.length <= 1) return arr;

    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
      const compare =
        order === "asc"
          ? arr[i][field] < pivot[field]
          : arr[i][field] > pivot[field];

      if (compare) {
        left.push(arr[i]);
      } else {
        right.push(arr[i]);
      }
    }

    return [
      ...Person.quickSort(left, field, order),
      pivot,
      ...Person.quickSort(right, field, order)
    ];
  }
}
// Example 
const persons = [
  new Person("Alice", 30, 70000, "F"),
  new Person("Bob", 25, 50000, "M"),
  new Person("Charlie", 35, 60000, "M"),
  new Person("Diana", 28, 80000, "F")
];  


const sortedByAgeAsc = Person.sort(persons, "name", "asc");
console.log("Sorted by age (asc):", sortedByAgeAsc);

const sortedBySalaryDesc = Person.sort(persons, "name", "desc");
console.log("Sorted by salary (desc):", sortedBySalaryDesc);