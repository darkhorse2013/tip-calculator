//function to calculate business logic.
function workoutTotalAmtWithTip(tipPercentage, billAmount){

//caculations
var totalAmountWithTip;
var billAmount;
var tipPercentage;

billAmountInt = billAmount;
tipPercentageDecimal = tipPercentage;

tipPercentageDecimal = tipPercentageDecimal/100;
totalAmountWithTip = billAmountInt + (billAmountInt * tipPercentageDecimal);

return totalAmountWithTip; 

}
