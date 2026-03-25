// Partial example

interface User {
  name: string;
  age: number;
  email: string;
}

type UpdateUser = Partial<User>;

function updateUser(id: string, updates: Partial<User>) {
  console.log(id, " and ", updates);
}

updateUser("123", { name: "New World" }); // just passed name and it is allowed

//Required

// instead of partial use Required

// Pick

type userPreview = Pick<User, "age" | "name">;

// Omit

type UserWithoutEmail = Omit<User, "email">;

// Now Email is not usable

//Record <Key, Value> Create an Object

type UserRoles = Record<string, "admin" | "user" | "guest">;

const roles: UserRoles = {
  aman: "admin",
  avi: "admin",
  guest1: "guest",
};
