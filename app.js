const timeE1 = document.getElementById("time");
const dateE1 = document.getElementById("date");

setInterval(() => {    
    let Datetime = new Date().toLocaleTimeString();
    let mont = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    let date2 = new Date();
    let comdate = date2.getDate() + " - " + mont[date2.getMonth()] + " - " + date2.getFullYear()
 
    timeE1.innerHTML = Datetime;
    dateE1.innerHTML = comdate;
}, 1000);
