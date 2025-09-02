//INTERFACES AND TYPE Aliases
//EXERCISE 1



interface Book {
    title: string;
    pages: number;
}

const book: Book = {
    title: "We were liars",
    pages: 256,
};

console.log(book);


//EXERCISE 2

interface Teacher {
    name: string;
    subject: string;
}

interface Employee {
    id: number;
    email: string;
}

type SchoolTeacher = Teacher & Employee;

const printTeacherInfo = (person: SchoolTeacher) => {
    console.log(`Name: ${person.name} subject: ${person.subject} id: ${person.id} email: ${person.email}`)
}

printTeacherInfo({
    name: "Sandra",
    subject: "Swedish",
    id: 1495,
    email: "sandra@gmail.com",
});


//EXERCISE 3

interface Car {
    brand: string;
    year: number;
}

type carModel = Car;

const printCar = (car: carModel) => {
    console.log(`Brand: ${car.brand} Year: ${car.year}`)
}; 

printCar({
    brand: "Nissan Qashqai",
    year: 2024
});

