// Constants
const accountID = 1234;
// Variables are 2 type
let accountEmail = 'MzYiI@example.com';
var accountPassword = '123456';
/* 
prefer not to use var,
because of issue in block
scope and functional scope

*/
let accountState;
// If a variable is not initialized, it will be undefined
console.table([accountID, accountEmail, accountPassword, accountState]);
