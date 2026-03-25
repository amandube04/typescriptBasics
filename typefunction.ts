/* Write the type signature for a function that:

Takes an array of objects and a key name
Returns an array of values for that key */

/* // Example usage:

pluck(users, "name"); // ["Aman", "Avinash"] — type: string[]
pluck(users, "age");  // [25, 30] — type: number[]
pluck(users, "xyz");  // ❌ Error: "xyz" is not a key */

const users = [
  { name: "Aman", age: 25 },
  { name: "Kalpesh", age: 30 },
];

function pluck() {}

//  idle, loading, success (with data), or error (with error message).

type APIState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error" };

type UserSate = APIState<User[]>;

function rederUser(state: UserSate) {
  switch (
    state.status
    // Then all the cases
  ) {
  }
}
