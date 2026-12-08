let age = 16
let gender = "male"
let verify = (age, gender) => {
    if (age >= 18 && gender == "male") {
        return ("you are eligible for ID card m")
    }
    else if (age >= 16 && gender == "female") {
        return ("you are eligible for Id crad f")
    }
    else {
        return ("apply for B.Form")
    }

}
let check = verify(age, gender)
console.log(check)