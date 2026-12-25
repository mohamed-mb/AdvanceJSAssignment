const accounts = [
{ id: 101, holder: 'Ali Hassan', balance: 2500, isActive: true, transactions:
[200, -50, -100] },
{ id: 102, holder: 'Sara Ali', balance: null, isActive: true, transactions:
[500, -120] },
{ id: 103, holder: null, balance: 900, isActive: false, transactions:
[100, -20, -30] },
{ id: 104, holder: 'John Doe', balance: 5000, isActive: true, transactions:
[1000, -200, -300, 150] }
];

const roleCapabilities = {
Viewer: {
viewAccount(accountId) {
return `${this.name} viewed account ${accountId}`;
}
},

Auditor: {
viewAuditLogs() {
return `${this.name} viewed audit logs`;
}
},

Approver: {
approveLoan(loanId) {
return `${this.name} approved loan ${loanId}`;
}
},

TransferOperator: {
transferFunds(fromId, toId, amount) {
return `${this.name} transferred $${amount} from ${fromId} to ${toId}`;
}
}
};

//TASK 1
function formatAccount(account) {
// your code
//- solution 1
const safeBalance = account.balance ?? 0;

  return {
    ...account,
    holder: account.holder ?? 'UNKNOWN',
    balance: safeBalance,
    status: account.isActive ? 'ACTIVE' : 'INACTIVE',
    availableBalance: safeBalance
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

accounts.forEach( (acc) =>{
    let myvar = formatAccount(acc)
    console.log(myvar)
}
);

//TASK 2
let result = [];
for (let i = 0; i < accounts.length; i++) {
if (accounts[i].isActive && (accounts[i].balance ?? 0) > 1000) {
result.push({
id: accounts[i].id,
holder: (accounts[i].holder ?? 'UNKNOWN').toUpperCase(),
balanceWithBonus: (accounts[i].balance ?? 0) * 1.02
});
}
}

let filteredAccouts = accounts.filter(acc => (acc.balance ?? 0) > 1000)
//console.log(filteredAccouts)
let finalResult = filteredAccouts.map((acc) => (
{
id: acc.id,
holder: (acc.holder ?? 'UNKNOWN').toUpperCase(),
balanceWithBonus: (acc.balance ?? 0) * 1.02
    }))
//console.log(finalResult)

//TASK 3
function getNetTransactionTotal(transactions) {
// your code
if (transactions.length == 0){
    console.log(0)
}
else{
let reducedData = transactions.reduce((total,transaction) => total + transaction,
0)
//reduce((accumulator,value)=>{},0)
/*
Iteration	Previous_total	Transaction	    New_total
Start	        0		         -               0
1	            0	            200	            200
2	            200         	-50	            150
3	            150         	-100	        50
*/
console.log(reducedData)
}

}
// getNetTransactionTotal([200, -50, -100]); // → 50
// getNetTransactionTotal([500, -120]); // → 380
// getNetTransactionTotal([1000, -200, -300, 150]); // → 650
// getNetTransactionTotal([]); // → 0

//TASK 4
function processAccounts(accounts, formatter) {
// your code
let processedVar = accounts.map(formatter)
//console.log(processedVar)
}
// Usage examples:
const summaries = processAccounts(accounts, formatAccount);
// → applies formatAccount to every account, returns new array
const names = processAccounts(accounts, (acc) => acc.holder ?? 'UNKNOWN');
// → returns array of holder names
// let ids = accounts.map((acc) => acc.holder + " is holding account with id " + acc.id)
// console.log(ids)

//TASK 5
const accountAlert = {
bankName: 'Secure Bank',
sendAlert() {
console.log(this.bankName + ' alert sent');
}
};
// Broken — this.bankName is undefined inside the callback:
//setTimeout(accountAlert.sendAlert, 1000);
//Fixed
let alertVar = accountAlert.sendAlert.bind(accountAlert)
//setTimeout(alertVar, 1000);
/*
const person = { name: "Alex" };

function introduce(greeting, punctuation) {
 console.log(`${greeting}, I am ${this.name}${punctuation}`);
}

introduce.call(person,"Hi","....")

const introduceAlex = introduce.bind(person);
console.log(introduceAlex)
// Called later:
//introduceAlex("Hey", "!!!");
*/


//TASK 6
function createFeeCalculator(rate) {
// your code — do not calculate anything here yet
return function(amount){
        return rate * amount
    }
}
const wireFee = createFeeCalculator(0.015);
const internationalFee = createFeeCalculator(0.03);
const atmFee = createFeeCalculator(0.005);
//console.log(wireFee(1000)); // → 15
//console.log(wireFee(2000)); // → 30
//console.log(internationalFee(1000)); // → 30
//console.log(atmFee(500)); // → 2.5

//TASK 7
function createEmployee(name) {
return { name };
}
//Object.assign(createEmployee('Ali'), roleCapabilities.Viewer,
//roleCapabilities.Auditor)
// Build these three employees:
const ali = Object.assign(createEmployee('Ali'),roleCapabilities.Viewer,roleCapabilities.Auditor)// Admin-level: Viewer + Auditor
const sara = Object.assign(createEmployee('Sara'),roleCapabilities.Viewer,roleCapabilities.TransferOperator)// Operations: Viewer + TransferOperator
const mona = Object.assign(createEmployee('Mona'),roleCapabilities.Approver,roleCapabilities.Auditor,roleCapabilities.Viewer)// Senior: Approver + Auditor + Viewer

// Expected behaviour:
//console.log(ali.viewAccount(101)); // → 'Ali viewed account 101'
//console.log(ali.viewAuditLogs()); // → 'Ali viewed audit logs'
//console.log(sara.viewAccount(102)); // → 'Sara viewed account 102'
//console.log(sara.transferFunds(101, 102, 500)); // → 'Sara transferred $500 from 101 to 102'
//console.log(mona.approveLoan('L-99')); // → 'Mona approved loan L-99'
//console.log(mona.viewAuditLogs()); // → 'Mona viewed audit logs'
//console.log(mona.viewAccount(104)); // → 'Mona viewed account 104'

//TASK 8
// const mo = {name:"Ali"}
// const mr = {age:30}
// mo.prototype = mr
// console.log(mo.prototype.age)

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
Object.assign(BankEmployee.prototype,roleCapabilities.Viewer,roleCapabilities.Auditor)// Admin-level: Viewer + Auditor
// Then create an instance and prove the methods work:
const reviewer = new BankEmployee('Layla'); // reviewer is a BankEmployee
//console.log(reviewer.viewAccount(103))
//console.log(reviewer.viewAuditLogs())
// reviewer.viewAccount(103) → ?
// reviewer.viewAuditLogs() → ?


//TASK 9
/*
Q1 Why is a pure function easier to test
in a banking application? - 
cannot change original argument  inside pure function
function add(account){
account.name + "" - correct
account = account1 - wroong 
}


Q2 When would you choose bind instead
of calling the method directly?
store the function and use it later
and preserve the this


Q3 What is the difference between a first-
class function and a higher-order
function?
first class function - function which can be stored, returned and passed as a argument
higher order function - function which takes another function as an argument / returns another function



Q4 What is the difference between
currying and bind? When would you use
each one?

currying - sequencial excution
bind - delayed excution

use bind to preserve the 'this' of the calling object


Q5 Why do teams prefer composition
over deep inheritance hierarchies in
permission systems?

small object
*/

//TASK 10
const secureTransfer = {
transferIfApproved(amount, approved) {
 if (!approved) {
    return 'Transfer denied' 
 }
    return `Transfered $${amount} Successfully`
}};
// Add the capability to sara:
Object.assign(sara, secureTransfer);
//console.log(sara.transferIfApproved(5000, false)); // → 'Transfer denied'



const accountsAlert = {
bankName: 'Secure Bank',
sendAlert() {
console.log(this.bankName + ' alert sent');
}
};

const employeeAlert = {
bankName: 'in Secure Bank'
};
let alertVar2 = accountsAlert.sendAlert.bind(employeeAlert)
setTimeout(alertVar2, 1000)
console.log(sara.transferIfApproved(5000, true)); // → success message with amount