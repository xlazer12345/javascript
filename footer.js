const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// turns each numbered month into a named month

const d = new Date();
let month = months[d.getMonth()]
//collects the date from the user
document.getElementById("date").innerHTML =`${month}`+` ${d.getFullYear()}`
//outputs the month and year
