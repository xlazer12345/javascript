document.addEventListener("DOMContentLoaded", function () {
    const button = 
        document.getElementById("calculate-button");
    const container = 
        document.getElementById("result");

    button.addEventListener("click", function () {
        const initialInvestment = 
            parseFloat(document.getElementById("initial-investment").value);
 
           
        const investmentYears =
            parseInt(document.getElementById("investment-years").value);
        let totalAmount = (initialInvestment*1.12/investmentYears) 
        

        for (let i = 1; i <= investmentYears; i++) 
         if (totalAmount <0) {container.innerHTML = "please enter a number larger then 0";
            
         }

        else{
   
            container.innerHTML = ` the total ammount you have to pay each month will be
         only $${totalAmount.toFixed(2)}.`}
    });
});