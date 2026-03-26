
// console.clear();


// let str = "naveen kumar"
// console.log(str.toUpperCase());
// let str1 = str.split(" ").join("_");
// console.log(str1);




// let email = prompt("enter your mail id:")
// if(email.includes("@" ) && email.endsWith(".com")){
//   console.log("VALID EMAIL");
  
// } else{
//     console.log("INVALID EMAIL");
    
// }




// let str = "javascript is very powerful language"
// let str1 = str. split(" ").length;
// console.log(str1);




// let str = "python python developer"
// let str1 = str.split(" ");
// str1[1] = "javascript";
// let result = str1.join(" ")
// console.log(result);




// let pwd = "Enter your password: "
// let str = /[A-Z]/.test(password);
// let str1= /[a-z]/.test(password);
// let str2 = /[0-9]/.test(password);
// let result = password.length >= 8;
// if(str && str1 && str2){
// console.log("password is strong");

// }else
// {
//     console.log("passwoed is weak");
    
// }




// let str = "hello"
// let str1 = str.split("").reverse().join("");
// console.log(str1);




// let year = prompt("enter the  year")
// let month = prompt("enter the month (1-12)")
// let date = prompt("enter the date(1-31)")
// let data = new Date()
// data.setFullYear(year)
// data.setMonth(month-1)
// data.setDate(date)
// alert(data);
// let weekNum =( data.getDay());
// let weekday = ("MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY");
// alert("you were born on"+ weekday);





// let now = new Date();
// let date = now.getDate();
// let min = now.getMinutes();
// let sec = now.getSeconds();
// console.log(now);




// let date = prompt("enter first date(YYYY-MM-DD)")
// let data1 = prompt("enter the second date(YYYY-MM-DD)")
// let d1 = new Date(date);
// let d2 = new Date(data1);
// let diff = demo.abs(d2-d1);
// console.log("difference in days: ");




let str = "javascript"
let freq = {};
for (let char of str) {
    if (freq[char]) {
        freq[char]++;
    } else {
        freq[char] = 1;
    }
}

console.log(freq);


