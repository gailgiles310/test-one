// Day 26: three ways to write a function that returns the same message.
// Run: node 01-arrow-functions.js
// Practice values only. These functions do not sign in to an account.

function traditionalLogin(username, password) {
  return `Logging in ${username} with password ${password}`;
}

const arrowLogin = (username, password) => {
  return `Logging in ${username} with password ${password}`;
};

// A single expression after the arrow returns its value without "return".
const shortLogin = (username, password) =>
  `Logging in ${username} with password ${password}`;

console.log(traditionalLogin('john_doe', 'practice_pass'));
console.log(arrowLogin('john_doe', 'practice_pass'));
console.log(shortLogin('john_doe', 'practice_pass'));


// Day 26: compare joining strings with + and using a template literal.
// Run: node 02-template-literals.js

const testUser = 'john_doe';
const testEnv = 'staging';
const testCount = 5;

const oldMessage =
  'Running ' + testCount + ' tests for user ' + testUser + ' in ' + testEnv;

// Template literals use backticks, with values inside ${...}.
const newMessage = `Running ${testCount} tests for user ${testUser} in ${testEnv}`;

console.log(oldMessage);
console.log(newMessage);



// Day 26: pull named properties out of an object into variables.
// Run: node 03-destructuring.js
// This configuration is data only; no website or browser is opened.

const testConfig = {
  baseUrl: 'https://testapp.com',
  timeout: 30000,
  retries: 3,
  browser: 'chromium',
};

// Read each property separately. Different names let both examples run.
const oldBaseUrl = testConfig.baseUrl;
const oldTimeout = testConfig.timeout;
console.log(oldBaseUrl, oldTimeout);

// Destructuring reads the two named properties in one statement.
const { baseUrl, timeout } = testConfig;
console.log(baseUrl, timeout);


// Day 26: combine arrays and copy an object with an additional property.
// Run: node 04-spread-operator.js

const basicTests = ['login', 'logout'];
const advancedTests = ['api_test', 'performance_test'];

const allTests = [...basicTests, ...advancedTests, 'security_test'];
console.log(allTests.join(', '));

const defaultConfig = { timeout: 30000, retries: 3 };
const customConfig = { ...defaultConfig, browser: 'firefox' };

console.log(customConfig.timeout, customConfig.retries, customConfig.browser);


// Day 26: use default values when an argument is not supplied.
// Run: node 05-default-parameters.js
// This function returns text; it does not run a browser test or wait.

const runTest = (testName, browser = 'chromium', timeout = 30000) => {
  return `Running ${testName} on ${browser} with ${timeout}ms timeout`;
};

console.log(runTest('login_test'));
console.log(runTest('login_test', 'firefox'));
console.log(runTest('login_test', 'firefox', 6000));


// Day 26: shorten object properties and method definitions.
// Run: node 06-object-shorthand.js
// All values are made up. No account is accessed.

const username = 'test_user';
const password = 'test_pass';

const user1 = {
  username: username,
  password: password,
};

// When a property and variable share a name, write the name once.
const user2 = {
  username,
  password,
};

console.log(user1.username, user1.password);
console.log(user2.username, user2.password);

const user = {
  username: 'admin',

  // A method written with the function keyword.
  login: function () {
    return `${this.username} logged in`;
  },

  // Concise method syntax: no colon or function keyword is needed.
  logout() {
    return `${this.username} logged out`;
  },
};

console.log(user.login());
console.log(user.logout());