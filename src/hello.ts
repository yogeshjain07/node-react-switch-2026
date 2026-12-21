interface User {
  id: number;
  name: string;
  email: string;
}

function greet(user: User): string {
  return `Hello ${user.name}, your id is ${user.id}`;
}

const yogesh: User = {
  id: 1,
  name: "Yogesh",
  email: "yogesh@example.com",
};

console.log(greet(yogesh));