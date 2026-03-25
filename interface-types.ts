// Interface Example

interface Users {
  name: string;
  age: number;
}

const user: Users = {
  name: "Aman",
  age: 26,
};

// Type Example

// Different Types

/* Union Types: type status = "active" | "inactive"
intersection types
Tuple types: type cordinates: [number, number]
Mapped/ conditional types  */

// Using Same name interface and types

interface smallMan {
  name: string;
}

interface smallMan {
  age: number;
}

const GrowingToBeBigMan: smallMan = {
  name: "Gullla",
  age: 54,
};

// Now try with Types

type gonnaLie = {
  name: string;
  bocaBaki: string;
};

/* type gonnaLie = { // This will through an duplicate error
    addMe: string
} */

// Optional readonly we all know right? just use readonly keyName: dataType

// Extending interface quite similar just use interface person {} interface personSession extends Person {}

// Now Discriminated Unions

type SuccessResponse = {
  status: "success";
  data: Users[];
};
type ErrorResponse = {
  status: "error";
  message: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(res: ApiResponse) {
  if (res.status === "success") {
    console.log(res.data);
  } else {
    console.log(res.message);
  }
}
