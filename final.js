// Problem-01: New Price for Eid Sale
function newPrice(currentPrice , discount ) {
      
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }  
    let discountedAmount = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountedAmount;
    return finalPrice.toFixed(3);
}
 const total = newPrice(1500, 20);
  console.log(total);

  
// Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
          if(typeof otp !== "string"){
            return "invalid";
          }
          if(otp.length !== 8){
            return false;
          }
          if(!otp.startsWith("ph-")){
            return false;
          }
         return true; 
}

// Problem-03: BCS Final Score Calculator

function finalScore (omr) {
          if(typeof omr !== "object" || omr == null){
            return "invalid";
          }
          const{right, wrong, skip} = omr;
          if(typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number"){
       return "invalid";
          }
         
          if(right + wrong + skip !== 100){
            return "invalid";
          }
          let score =(right*1) - (wrong*0.5);
          return Math.round(score);
        }

// Problem-04: Upcoming Gono Vote
function gonoVote(array) {
           if (!Array.isArray(array)) {
    return "Invalid";
  }

  let haCount = 0;
  let naCount = 0;

  for (let vote of array) {
    if (vote === "ha") {
      haCount++;
    } else if (vote === "na") {
      naCount++;
    }
  }

  if(haCount > naCount) {
    return true;
  } 
  else if (haCount === naCount) {
    return "equal";
  } 
  else {
    return false;
  }
}
 
// Problem-05: Text Analyzer for an AI Company
function analyzeText(text){
    if(typeof text !== "string"){
        return "invalid";
    }
    const words = text.split(' ');
    let longestword = "";
    for(let word of words){
        if (word.length > longestword.length){
            longestword = word;
        }
    }
    const totalcharts = text.split(' ').join("").length;
    return{
        longword: longestword,
        token: totalcharts
    }
}