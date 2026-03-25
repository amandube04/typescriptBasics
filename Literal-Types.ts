// Literal Example

type Direction = "north" | "south" | "east" | "west";
type RollDice = 1 | 2 | 3 | 4 | 5 | 6;
type toggle = true | false;

// Narrowing

function processed(input: string | number | null) {
  if (input == null) {
  }

  if (typeof input === "string") {
  } else {
  }
}
