type User = {
    name: string;
    age: number | null;
    email?: string; // optional property
};

let user1: User = {
    name: "Rekha",
    age: 20,
    email: "rekha@gmail.com"
};

let user2: User = {
    name: "shiva",
    age: null
};

function printUser(user: User): void {
    let ageInfo = user.age === null ? "Age not provided" : user.age;

    let emailInfo = user.email ? user.email : "Email not provided";

    console.log(user.name + " - " + ageInfo + " , " + emailInfo);
}

printUser(user1);
printUser(user2);