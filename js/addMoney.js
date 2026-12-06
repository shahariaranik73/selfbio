document.getElementById("add-money-btn").addEventListener("click", function () {
    // 1 get bank account
    const bankAccount = getValueFromInput("add-money-bank");
    if (bankAccount == "Select a Bank") {
        alert("Plaease Select a Bank");
        return;
    }
    // 2 get bank Account number
    const accno = getValueFromInput("add-money-number");
    if (accno.length != 11) {
        alert("Invalid Account Number")
        return;
    }
    // get ammount
    const ammount = getValueFromInput("add-money-amount");
    const currentBalance = getBalance();

    const newBalance = currentBalance + Number(ammount);
    console.log(newBalance)

    const pin = getValueFromInput("add-money-pin");
    if (pin == "1234") {
        alert("Add Money Success");
        setBalance(newBalance);

        // 1- history-container ke dhoro
        const history = document.getElementById("history-container");

        // 2- new div create korbo 
        const newHistory = document.createElement("div");

        // 3 - new div er vitor innerHtml add korbo 
        newHistory.innerHTML = `
            <div class="transation-card p-5 bg-base-100">
            Add Money Success From
            ${bankAccount} , acc-no ${accno} at ${new Date ()}
            </div>
        `
        // 4- history container e  newDive append korbo 
        history.append(newHistory);

    }
    else {
        alert("Invalid Pin");
        return;
    }

})