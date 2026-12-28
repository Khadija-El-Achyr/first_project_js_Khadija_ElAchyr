alert("BANK ELACHYR WELCOME YOU Mr/Ms")
// nom = nom.split(" ").
// age = age.replaceAll(" ", "")

let obj1 = []
let obj2 = []
while (true) {
    let x = + prompt("{1 = SIN UP} ? {2 = LOG IN} ? {3 = CHANGING PASSWORD} ? {4 = EXIT} ?")
    console.log(x);
    if (x == 4) {
        alert("THANK YOU FOR USING EL ACHYR BANK");
        break;
    }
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
        obj1.push(email)
        let age = prompt("ENTER UR AGE")
        while (isNaN(age) || age == "" || age.replaceAll(" ", "").length >= 3) {
            alert("INVALID AGE")
            age = prompt("ENTER UR AGE")
        }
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
    } else if (x == 2) {
        let log_email = prompt("ENTER UR EMAIL FOR LOG IN")
        let log_password = prompt("ENTER UR PASSWORD FOR LOG IN")
        for (let i = 0; i < obj1.length; i++) {
            while (log_email !== obj1[i] || log_password !== obj2[i] || log_email == "" || log_password == "") {
                alert("UR EMAIL OR PASSWORD INCORRECT")
                log_email = prompt("ENTER UR EMAIL FOR LOG IN")
                log_password = prompt("ENTER UR PASSWORD FOR LOG IN")
            }
            if (log_email === obj1[i] || log_password === obj2[i]) {
                alert("WELCOME TO UR ACCOUNT Mr/Ms " + nom)   
            }
        }

    } else if (x == 3) {
        let his_email = prompt("ENTER UR EMAIL")
        for (let index = 0; index < obj1.length; index++) {
            while (his_email !== obj1[index]) {
            alert("INVALID EMAIL")
            his_email = prompt("ENTER UR EMAIL")
        }    
        }
        let new_password = prompt("ENTER UR NEW PASSWORD")
        while (new_password.includes(" ") || new_password == "" || new_password.length < 7 || !/[@#\-+*\/]/.test(new_password)) {
            alert("INVALID PASSWORD")
            new_password = prompt("ENTER UR PASSWORD")
        }
        for (let e = 0; e < obj2.length; e++) {
            password[e] == new_password    
        }
    }
}
