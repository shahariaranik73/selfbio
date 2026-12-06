

console.log('btn click')

document.getElementById('login-btn').addEventListener('click', function () {
    /***
     *1- get the Mobile number input
     */
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    // console.log(contactNumber)


    //2- get the pin input

    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;


    //  * 3 - mach pin and number
    if (contactNumber == "0123456789" && pin == "1234"){
        //* 3-1= true :>>give alert > home page 

        alert("Log in Success");

        window.location.assign("portal.html");

    }
    else{
        //* 3-2= fals :>>give alert > retuen
        alert("Login Failed");
        return
    }

    
    
})