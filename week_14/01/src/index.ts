interface User {
    id: string;
    name: string;
    age: number;
    email: string;
    password: string;
}

type UpdateProp = Pick<User, 'name'|'age'|'email'>

function updateUser(UpdateProp: UpdateProp){
    // Hit the database to update the user
}