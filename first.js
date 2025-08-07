const days =document.getElementById("Days");
const hours =document.getElementById("Hours");
const minutes =document.getElementById("Mins");
const seconds =document.getElementById("secs");

const updatecountdown =(deadline) => {
  const currenttime = new Date();
  const timedifference = deadline - currenttime;
  console.log(timedifference);
  
}

const countdown = (targetdate)=>{
  setInterval(() => updatecountdown(targetdate),1000);
}



const targetdate = new Date("june 01 2025 00:00:00").countdown(targetdate);