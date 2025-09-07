document.addEventListener("DOMContentLoaded", function () {
    const d = new Date();

    const button = 
        document.getElementById("calculate-button");
    const container = 
        document.getElementById("result");

    button.addEventListener("click", function () {
        const initialInvestment = 
            parseFloat(document.getElementById("initial-investment").value);
        const interestRate = .33
           
        const investmentYears =
            parseInt(document.getElementById("investment-years").value);
        let totalAmount = initialInvestment;

        for (let i = 1; i <= investmentYears; i++) {
            totalAmount *= (1 + interestRate);
        }
         if (totalAmount <0) {container.innerHTML = "please enter a number larger then 0"}

        else{container.innerHTML = `in ${investmentYears+d.getFullYear()} , your investment`+
        ` will be worth $${totalAmount.toFixed(2)}.`}
    });
});