alert("BANK ELACHYR WELCOME YOU Mr/Ms")
// nom = nom.split(" ").
// age = age.replaceAll(" ", "")

let x = + prompt("{1 = SIN UP} ? {2 = LOG IN} ? {3 = CHANGING PASSWORD} ? {4 = EXIT} ?")
console.log(x);
let obj1 = []
let obj2 = []
if (x == 1) {
    let nom = prompt("ENTER UR NAME")
    while (nom.replaceAll(" ", "").length < 5 || nom == "" || !/^[a-zA-Z\s]+$/.test(nom)) {
        alert("INVALID NAME")
        nom = prompt("ENTER UR NAME")
    }   
    nom = nom.trim()
    nom = nom.charAt(0).toUpperCase() + nom.slice(1).toLowerCase()
    console.log(nom);
    let email = prompt("ENTER UR EMAIL")
    email = email.replaceAll(" ", "")
    while (email.length < 10 || email == "" || !email.includes("@gmail.com") || (email.indexOf("@") !== email.lastIndexOf("@"))) {
        alert("INVALID EMAIL")
        email = prompt("ENTER UR EMAIL")
    }
    email = email.toLowerCase()
    console.log(email);
    let age = prompt("ENTER UR AGE")
    while (isNaN(age) || age == "" || age.replaceAll(" ", "").length >= 3) {
        alert("INVALID AGE")
        age = prompt("ENTER UR AGE")
    }
    obj1.push(email)
    age = Number(age);
    console.log(age);
    let password = prompt("ENTER UR PASSWORD")
    // let arr = ["@","#","-","+","*","/"]
    while (password.includes(" ") || password == "" || password.length < 7 || !/[@#\-+*\/]/.test(password)) {  
        alert("INVALID PASSWORD")
        password = prompt("ENTER UR PASSWORD")
    }
    let password1 = prompt("CONFIRM UR PASSWORD")
    while (password1 !== password || password1 == "") {
        alert("INVALID CONFIRM PASSWORD")
        password1 = prompt("CONFIRM UR PASSWORD")
    }
    obj2.push(password)
console.log(obj1);
console.log(obj2);
}
