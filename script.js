function calculateEMI() {
    
    let loanAmount = document.getElementById('loanAmount').value;
    let interestRate = document.getElementById('interestRate').value;
    let loanTenure = document.getElementById('loanTenure').value;

    let monthlyInterestRate = (interestRate / 100) / 12;
    let numberOfMonths = loanTenure * 12;

    let emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) / (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);

    document.getElementById('emiResult').innerText = emi.toFixed(2);
}
