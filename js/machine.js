
// machine create id nd return value

function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}

// machine Balanse 

function getBalance() {
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log("Current Balance", Number(balance))
    return Number(balance);
}

// machine send balanse value

function setBalance(value) {
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// macchine id > hidden 
function showOnly(id) {
    const addmoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout");
    const history = document.getElementById("history");

    // console.log(`add money- ${addmoney}, cash -${cashout}`)

    //  sobaike hide kore daw
    addmoney.classList.add("hidden")
    cashout.classList.add("hidden")
    history.classList.add("hidden")

    // idd Wala element only visabale

    const selected = document.getElementById(id);
    selected.classList.remove("hidden")


}