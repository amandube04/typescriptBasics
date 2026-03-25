// Any

const myVotingCard: any = "No still waiting";

console.log(myVotingCard.toFixed(2)); // No compile time Error it will fail at run time.

// Unknown

const whoPassedthePoliceExam: unknown = "Alec";

//console.log(whoPassedthePoliceExam.toFixed(2));  // throw compile time error

// To make it work you have to check

if (typeof whoPassedthePoliceExam === "string") {
  console.log(whoPassedthePoliceExam.toUpperCase());
}

// Never

function throwError(msg: string): never {
  throw new Error(msg);
}
