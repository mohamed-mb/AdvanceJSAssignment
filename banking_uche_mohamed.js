const accounts = [
  {
    id: 101,
    holder: "Ali Hassan",
    balance: 2500,
    isActive: true,
    transactions: [200, -50, -100],
  },
  {
    id: 102,
    holder: "Sara Ali",
    balance: null,
    isActive: true,
    transactions: [500, -120],
  },
  {
    id: 103,
    holder: null,
    balance: 900,
    isActive: false,
    transactions: [100, -20, -30],
  },
  {
    id: 104,
    holder: "John Doe",
    balance: 5000,
    isActive: true,
    transactions: [1000, -200, -300, 150],
  },
];

const roleCapabilities = {
  Viewer: {
    viewAccount(accountId) {
      return `${this.name} viewed account ${accountId}`;
    },
  },

  Auditor: {
    viewAuditLogs() {
      return `${this.name} viewed audit logs`;
    },
  },

  Approver: {
    approveLoan(loanId) {
      return `${this.name} approved loan ${loanId}`;
    },
  },

  TransferOperator: {
    transferFunds(fromId, toId, amount) {
      return `${this.name} transferred $${amount} from ${fromId} to ${toId}`;
    },
  },
};
//---------------------------------ANSWERS---------------------------------------
//Authors: Uche & Mohamed
//Contains answers for Tasks 1-9 & Optional Tak

//TASK 1
function formatAccount(account) {
  // your code
  //- solution 1
  const safeBalance = account.balance ?? 0;

  return {
    ...account,
    holder: account.holder ?? "UNKNOWN",
    balance: safeBalance,
    status: account.isActive ? "ACTIVE" : "INACTIVE",
    availableBalance: safeBalance,
  };

  /* - solution 2 using template literals
let status = account.isActive ? "ACTIVE" : "INACTIVE";
 return `{ id: ${account.id}, holder: '${account.holder ?? "UNKNOWN"}', balance: ${account.balance ?? 0}, isActive: ${account.isActive}, transactions: [${account.transactions}], status: ${status}${account.balance && account.holder
        ? `, availableBalance: ${account.balance}`
        : ""}
}`;
  */
}
// Expected output for accounts[0]:
// { id: 101, holder: 'Ali Hassan', balance: 2500, isActive: true,
// transactions: [...], status: 'ACTIVE', availableBalance: 2500 }
// Expected output for accounts[1] — null balance:
// { ..., balance: 0, availableBalance: 0, status: 'ACTIVE' }
// Expected output for accounts[2] — null holder:
// { ..., holder: 'UNKNOWN', status: 'INACTIVE' }

console.log("TASK 1");
accounts.forEach((acc) => {
  let myvar = formatAccount(acc);
  console.log(myvar);
});

//TASK 2
let result = [];
for (let i = 0; i < accounts.length; i++) {
  if (accounts[i].isActive && (accounts[i].balance ?? 0) > 1000) {
    result.push({
      id: accounts[i].id,
      holder: (accounts[i].holder ?? "UNKNOWN").toUpperCase(),
      balanceWithBonus: (accounts[i].balance ?? 0) * 1.02,
    });
  }
}

let finalResult = accounts
  .filter((acc) => (acc.balance ?? 0) > 1000)
  .map((acc) => ({
    id: acc.id,
    holder: (acc.holder ?? "UNKNOWN").toUpperCase(),
    balanceWithBonus: (acc.balance ?? 0) * 1.02,
  }));

console.log("TASK 2");
console.log(finalResult);

/*
The functional version is declarative - tells what to do; 
The loop version is imperative - tells how to do it;
*/
//TASK 3
function getNetTransactionTotal(transactions) {
  // your code
  let reducedData = transactions.reduce(
    (total, transaction) => total + transaction,
    0,
  );
  // The initial value 0 starts the accumulator at zero and prevents errors when the array is empty.
  console.log(reducedData);
}
console.log("TASK 3");
getNetTransactionTotal([200, -50, -100]); // → 50
getNetTransactionTotal([500, -120]); // → 380
getNetTransactionTotal([1000, -200, -300, 150]); // → 650
getNetTransactionTotal([]); // → 0

//TASK 4
// formatter is passed as an argument just like any other value, like accounts- thus functions are  first-class citizen in Javascript.
function processAccounts(accounts, formatter) {
  // your code
  return accounts.map(formatter);
}
// Usage examples:
const summaries = processAccounts(accounts, formatAccount);
// → applies formatAccount to every account, returns new array
const names = processAccounts(accounts, (acc) => acc.holder ?? "UNKNOWN");
// → returns array of holder names
console.log("TASK 4");
console.log(summaries);
console.log(names);

//TASK 5
const accountAlert = {
  bankName: "Secure Bank",
  sendAlert() {
    console.log("TASK 5");
    console.log(this.bankName + " alert sent");
  },
};
// Broken — this.bankName is undefined inside the callback:
//setTimeout(accountAlert.sendAlert, 1000);
//Fixed
let alertVar = accountAlert.sendAlert.bind(accountAlert);
setTimeout(alertVar, 1000);

/*
In the broken code, passing a method as a plain callback loses its original this binding.
setTimeout calls the method without accountAlert as its receiver,
so this refers to the timer context instead of accountAlert.
*/

//TASK 6
function createFeeCalculator(rate) {
  // your code — do not calculate anything here yet
  return function (amount) {
    return rate * amount;
  };
}
const wireFee = createFeeCalculator(0.015);
const internationalFee = createFeeCalculator(0.03);
const atmFee = createFeeCalculator(0.005);

console.log("TASK 6");
console.log(wireFee(1000)); // → 15
console.log(wireFee(2000)); // → 30
console.log(internationalFee(1000)); // → 30
console.log(atmFee(500)); // → 2.5

/*
Currying is more practical as it lets us reuse a fixed rate for multiple amounts without passing the same rate every time.
*/

//TASK 7
function createEmployee(name) {
  return { name };
}

// Build these three employees:
const ali = Object.assign(
  createEmployee("Ali"),
  roleCapabilities.Viewer,
  roleCapabilities.Auditor,
); // Admin-level: Viewer + Auditor
const sara = Object.assign(
  createEmployee("Sara"),
  roleCapabilities.Viewer,
  roleCapabilities.TransferOperator,
); // Operations: Viewer + TransferOperator
const mona = Object.assign(
  createEmployee("Mona"),
  roleCapabilities.Approver,
  roleCapabilities.Auditor,
  roleCapabilities.Viewer,
); // Senior: Approver + Auditor + Viewer

// Expected behaviour:
console.log("TASK 7");
console.log(ali.viewAccount(101)); // → 'Ali viewed account 101'
console.log(ali.viewAuditLogs()); // → 'Ali viewed audit logs'
console.log(sara.viewAccount(102)); // → 'Sara viewed account 102'
console.log(sara.transferFunds(101, 102, 500)); // → 'Sara transferred $500 from 101 to 102'
console.log(mona.approveLoan("L-99")); // → 'Mona approved loan L-99'
console.log(mona.viewAuditLogs()); // → 'Mona viewed audit logs'
console.log(mona.viewAccount(104)); // → 'Mona viewed account 104'

/*
Composition - 
Composition is practical here because 
versatality - employee object can have different combinations of independent role capabilities, which can be combined dynamically. 
*/

//TASK 8
class BankEmployee {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
}
// Your task: apply two capabilities to the prototype here
// Object.assign(BankEmployee.prototype, ...);
Object.assign(
  BankEmployee.prototype,
  roleCapabilities.Viewer,
  roleCapabilities.Auditor,
); // Admin-level: Viewer + Auditor
// Then create an instance and prove the methods work:
const reviewer = new BankEmployee("Layla"); // reviewer is a BankEmployee
console.log("TASK 8");
console.log(reviewer.viewAccount(103));
console.log(reviewer.viewAuditLogs());

/*
Memory Implementations
Object.assign() copies only the function reference, not the implementation. 
Therefore, Task 7 does not create a completely new function object for every employee.
But the main memory advantage of Task 8 is that the method properties are shared through the prototype instead of being stored separately on every object.
*/

//TASK 9
/*
Q1 Why is a pure function easier to test
in a banking application? - 
A pure function always produces the same output for the same set of inputs and doesnot modify external data. 
This reduces unexpected side effects in financial calculations - banking apps
Testing is also easier when the behaviour is not changing, we can provide certain inputs and compare the output later.

Q2 When would you choose bind instead
of calling the method directly?
I would choose .bind() when I need to pass the method as a callback and also preseve its this context; as bind returns a function
which can be stored and used later
accountAlert.sendAlert.bind(accountAlert); // exceutes later
Calling the method directly executes it immediately.
accountAlert.sendAlert(); // executes immediately

Q3 What is the difference between a first-
class function and a higher-order
function?
first- class function - 
The function is treated as a value, which can be assigned to variables, passed as an argument to a function and returned from another functions.
const formatter = account => account.holder;
higher-order function - 
A function which takes another function as an argument / returns a function.
function processAccounts(accounts, formatter) {
  return accounts.map(formatter);
}


Q4 What is the difference between
currying and bind? When would you use
each one?

currying - 
1.transforms a function into a sequence of functions that takes arguments in stages.
2. use - when need to reuse a function with fixed arguments
const wireFee = createFeeCalculator(0.015);
bind - 
1.creates a new function with preserved this context; the new function can be stored and used later.
2.use - to preserve the 'this' of the calling object
const alert = accountAlert.sendAlert.bind(accountAlert);

Q5 Why do teams prefer composition
over deep inheritance hierarchies in
permission systems?
1. Allow developers to combine small, reusable components without creating separate Classes for every new usecases.
2. This make the code scalable, testable and maintainable.
Example: Role-based-responsiblities
Object.assign(
  employee,
  roleCapabilities.Viewer,
  roleCapabilities.Auditor
);
*/

//Optional Task
const secureTransfer = {
  transferIfApproved(amount, approved) {
    if (!approved) {
      return "Transfer denied";
    }
    return `Transfered $${amount} Successfully`;
  },
};
// Add the capability to sara:
Object.assign(sara, secureTransfer);
console.log("Optional TASK");
console.log(sara.transferIfApproved(5000, false)); // → 'Transfer denied'
console.log(sara.transferIfApproved(5000, true)); // → success message with amount
