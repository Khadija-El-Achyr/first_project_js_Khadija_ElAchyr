alert("BANK ELACHYR WELCOME YOU Mr/Ms")
// nom = nom.split(" ").

let x = + prompt("{1 = SIN UP} ? {2 = LOG IN} ? {3 = CHANGING PASSWORD} ? {4 = EXIT} ?")
console.log(x);
if (x == 1) {
    let nom = prompt("ENTER UR NAME")
    if (/^[azAZ\s]$/.test(nom)) {
        nom = nom.replaceAll(" ", "")
        while (nom.length <= 5) {
            alert("UR NAME SHOULD BE MORE THAN 5 CHARACTERS")
            nom = prompt("ENTER UR NAME")
        }
    } else {
        alert("UR NAME SHOULD BE CONTAIN ONLY LETTERS ")
        nom = prompt("ENTER UR NAME")    
    }
    nom = nom.trim()
    nom = nom.charAt(0).toUpperCase() + nom.slice(1).toLowerCase()
    console.log(nom);
    // let email = prompt("ENTER UR EMAIL")
    // let age = prompt("ENTER UR AGE")
    // let password = prompt("ENTER UR PASSWORD")
    // let password1 = prompt("CONFIRM UR PASSWORD")
}
