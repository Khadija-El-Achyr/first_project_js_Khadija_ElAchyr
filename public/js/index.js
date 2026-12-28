alert("BANK ELACHYR WELCOME YOU Mr/Ms")
// nom = nom.split(" ").

let x = + prompt("{1 = SIN UP} ? {2 = LOG IN} ? {3 = CHANGING PASSWORD} ? {4 = EXIT} ?")
console.log(x);
if (x == 1) {
    let nom = prompt("ENTER UR NAME")
    while (nom.replaceAll(" ", "").length < 5 || !/^[a-zA-Z\s]+$/.test(nom)) {
        alert("INVALID NAME")
        nom = prompt("ENTER UR NAME")
    }   
    nom = nom.trim()
    nom = nom.charAt(0).toUpperCase() + nom.slice(1).toLowerCase()
    console.log(nom);
    let email = prompt("ENTER UR EMAIL")
    email = email.replaceAll(" ", "")
    while (email.length < 10 || !email.includes("@") || (email.indexOf("@") !== email.lastIndexOf("@"))) {
        alert("INVALID EMAIL")
        email = prompt("ENTER UR EMAIL")
    }
    email = email.toLowerCase()
    console.log(email);
    let age = + prompt("ENTER UR AGE")
    age = age.replaceAll(" ", "")
    while (isNaN(age) || age == "" || age >= 3) {
        alert("INVALID AGE")
        age = + prompt("ENTER UR AGE")
    }
    console.log(age);
    

    // let password = prompt("ENTER UR PASSWORD")
    // let password1 = prompt("CONFIRM UR PASSWORD")
}
