//ENUMS
//EXERCISE 1


enum Color {
    Red,
    Green,
    Blue, 
}

const showColor = (color: Color) => {
    if (color === Color.Red) {
        console.log("You choose red!");
    } else if (color === Color.Green) {
        console.log("You choose green!");
    } else if (color === Color.Blue) {
        console.log("You choose blue!");
    }
};

showColor(Color.Blue);


//EXERCISE 2

enum PizzaSize {
    Small,
    Medium,
    Large,
}

const orderPizza = (pizza: PizzaSize) => {
    if (pizza === PizzaSize.Small) {
        console.log("You ordered a small pizza.")
    } else if (pizza === PizzaSize.Medium) {
        console.log("You ordered a medium pizza.")
    } else if (pizza === PizzaSize.Large) {
        console.log("You ordered a Large pizza.")
    }
};

orderPizza(PizzaSize.Medium);


//EXERCISE 3

enum Role {
    Admin,
    User,
    Guest,
}

const printRole = (role: Role) => {
    if (role === Role.Admin) {
        console.log("You have full access.")
    } else if (role === Role.User) {
        console.log("You have limited access.")
    } else if (role === Role.Guest) {
        console.log("You have guest access.")
    }
};

printRole(Role.Admin);

