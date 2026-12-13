// let grocery_list = [ 'eggs', 'milk', 'bread', 'cake'];
// // console.log(grocery_list[0]);
// // console.log(grocery_list[1]);
// // console.log(grocery_list.length);

// let testUsers = [ 'john_doe', 'jane_smith','admin_user' ];
// let passwords = [ 'john_doe', 'jane_smith','admin_user' ];

// //methods
// //push() - adds items to the end
// //unshift() - adds items to the beginning
// //slice() - gives you a subset
// //includes() - checks if a value exists

// console.log(testUsers);
// testUsers.push('new_tester');
// console.log(testUsers);

//OBJECTS
// let card = {
//     fname: "Tony",
//     phone: "2015699874",
//     email: "tony@email.com"
// };
// console.log(card.fname);
// console.log(card['email']);

// let testUser1 = {
//     username: 'john_doe',
//     password: 'password123',
//     email: 'john@test.com',
//     role: 'user',
//     isActive: true
// }

// console.log(testUser1.username);
// console.log(testUser1.isActive);


let testConfig = {
    baseUrl: 'https://testapp.com', //string
    browsers: [ 'chromium', 'firefox', 'webkit'], //array
    credentials: {
        admin: { username: 'admin', passwords: 'admin123' } //nested object
    },
}

console.log(testConfig.browsers[1]);
console.log(testConfig.credentials.admin.username);

