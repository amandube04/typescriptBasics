// generics Example

function getFirst<T>(arr: T[]): T {
  return arr[0];
}

getFirst<number>([1, 2, 3, 4]);
getFirst<string>(["1", "2"]);
