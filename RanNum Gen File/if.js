
const Input = document.getElementById("input1");
const Submit = document.getElementById("Submit");
const Output = document.getElementById("output");

 
Submit.onclick = function () {

    age = Input.value;
    age = Number(age);
 
    if(age <= 0) {
     
        Output.textContent = `You can't be 0 years old!`
    
     }
    
    else if (age >= 18)
     {
        Output.textContent = `You are eligible for a drivers license!`
    
        if (hasLicense) {
            Output.textContent = `You have a license!`
        }
    
        else (
            Output.textContent = `You have a license!`
        )
    }
    
    else {
        Output.textContent = `You are not eligible for a license!`
    }
    
}