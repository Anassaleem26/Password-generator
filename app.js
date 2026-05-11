let upperset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerset = "abcdefghijklmnopqrstuvwxyz"
let numset = "1234567890";
let symbolset ="!@#$%^&*()-_=+/";

let upperinput = document.getElementById("upper-case");
let lowerinput = document.getElementById("lower-case");
let numberinput = document.getElementById("number");
let symbolinput = document.getElementById("symbol");
let button = document.getElementById("btn");
let passBox = document.getElementById("pass-Box");
let totalChar = document.getElementById("total-char")

let getRandomData = (dataSet) =>{
    return dataSet[Math.floor(Math.random() * dataSet.length)];    
}

let generatPassword = (password = "") => {
    if(upperinput.checked){
       password += getRandomData(upperset);
    }
   
    if(lowerinput.checked){
       password += getRandomData(lowerset);
    }
   
    if(numberinput.checked){
        password += getRandomData(numset)
     
    }
    if(symbolinput.checked){
        password += getRandomData(symbolset)
        console.log(password);
    }
    if(password.length < totalChar.value){
        return generatPassword(password)
    }
    passBox.innerText = truncateString (password, totalChar.value);
}
generatPassword()

button.addEventListener('click', () =>{
    generatPassword()
})

function truncateString(str, num) {
    if (str.length > num) {
        let subStr = str.substring(0, num);
        return subStr;
    } else {
        return str;
    }
}