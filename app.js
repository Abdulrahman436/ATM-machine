
alert("Welcome to Atm machine \n Abdul Rahman")

let balance = 50000;  
let pincode = 3322;       

let userPin = prompt("Enter your pin code");

if (userPin == pincode) {
 
  alert("correct pin");

  let withdraw = prompt("Kitna paisa nikalna hai?");

  if (withdraw > 0) {
   
    if (withdraw <= balance) {
      
      balance = balance - withdraw;
      alert("Withdraw successful! current balance " + balance + " PKR");
    } 
    else {
      alert("Itna balance  nahi hai!");
    }
  } 
  else {
    alert("kyu ayee ho");
  }

} 
else {
  alert("Incorrect pin");
}



 