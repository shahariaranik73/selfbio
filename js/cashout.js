
document.getElementById('cashout-btn').addEventListener("click", function () {
    // 1 - get the 11 digit agent number & valid
    const cashoutNumber = getValueFromInput("cashout-number");
        if(cashoutNumber.length!=11){
            alert ("Invalid Number");
            return;
        }

    // 2- get the ammount , validate , convert the number

    const amount = getValueFromInput("cashout-amount");

    // 3- get the current Balance , validate , convert the number
    const currentBalance = getBalance();

    //4- Calculate New Balance
    const newBalance = currentBalance - Number(amount);

    if (newBalance < 0) {
        alert("Inavlid Balance")
        return
    }
    // gget the pin and verify
    const pin = getValueFromInput("cashout-pin");

    if (pin === "1234") {
        alert("Cashout SuccessFul");
        setBalance(newBalance);

        // 1- history-container ke dhoro
        const history = document.getElementById("history-container");

        // 2- new div create korbo 
        const newHistory = document.createElement("div");

        // 3 - new div er vitor innerHtml add korbo 
        newHistory.innerHTML = `
            <div class="transation-card p-5 bg-base-100">
            Cashout  Success to
            ${cashoutNumber} , at ${new Date ()}
            </div>
        `
        // 4- history container e  newDive append korbo 
        history.append(newHistory);

    }
    else {
        alert("invalid Pin");
        return
    }

    


})

// document.getElementById('cashout-btn').addEventListener('click', function () {
//     // 1 - get the 11 digit agent number & valid

//     const cashoutInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutInput.value;

//     if(cashoutNumber.length !=11){
//         alert("Invalid Agent Number")
//         return
//     }

//     // 2- get the ammount , validate , convert the number
//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount)

//     // 3- get the current Balance , validate , convert the number
//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     // Calculate New Balance
//     const newBalance = Number(balance) - Number(cashoutAmount);

//     if (newBalance < 0) {
//         alert('Invalid Balance');
//         return
//     }
//     // gget the pin and verify

//     const cashoutPinInput = document.getElementById('cashout-pin');
//     const pin = cashoutPinInput.value;
//     if (pin === '1234') {
//         alert("cshout SuccessFul")
//         balanceElement.innerText = newBalance;
//     }
//     else {
//         alert('Invalid Pin')
//         return
//     }
//     // 5-1= true :show alert > set balance
//     // 5-1= false :show error alert > return


// })