// 1. Arrow Functions / a shorter way to write a function

// Traditional function

function traditionalLogin(username, password){
    return `Logging in ${username} with ${password}`;
};

let login = ((username, password) => 
    `Logging in ${username} with ${password}`
);

// console.log(traditionalLogin("giles", 123))
// console.log(login("giles", 123))

// function add (a, b=0) {
//     return a + b;
// }

let add = (a, b=0) => a + b;
// console.log(add(2, 3));

//concatenation
const testPerson = "Giles";
const browserName = "chromium";
const result = "passed";

console.log( testPerson + " is using " + browserName + ", and the test " + result + ".");

//Using Template literal
let practice = (testPerson, browserName = "chromium", result = "passed") => 
console.log(`${testPerson} is using ${browserName}, and the test ${result}.`);

practice(testPerson, browserName, result);


/* Write your own function with a default browser,like openSite(url, browser = "chromium").
call it 3 ways: with no browser, with firefox and with webkit.*/

let openSite = (url, browser="chromium")=> console.log(`Opening ${url} in ${browser}`);

openSite("https://site.com");
openSite("https://site.com", "firefox");
openSite("https://site.com", "webkit");