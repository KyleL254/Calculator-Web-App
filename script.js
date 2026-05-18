const screen = document.getElementById("screen"); //Selecting calculator screen
const buttons = document.querySelectorAll("button"); //Selecting all calculator buttons

let currentInput = ""; /*Variable to store current calculator inputs*/

//The following lines of code loop through each button
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value || button.textContent;
//If the button as a data-value eg. the '*' button use that otherwise use visible buttons text

        if (value === "RESET"){
            currentInput = ""; //Resets the calculator screen
            screen.textContent = "0" 
        }

        else if (value === "DEL"){
            currentInput = currentInput.slice(0, -1);//Deletes the last input value
             if (currentInput === ""){ 
                screen.textContent = "0";//If deleting the very 1st input value displays 0
             }else{
                screen.textContent = currentInput;
             }
        }

        else if (value === "="){ //Equates the formula
            try{
                currentInput = eval(currentInput).toString();
                screen.textContent = currentInput;
            }catch{
                screen.textContent = "Error"; //Displays 'ERROR' if expression is invalid
                currentInput = "";
            }
        }

        else{
            const operators = ["+", "-", "*", "/"]; //Array for calculator operators
            const lastCharacter = currentInput.slice(-1);

            if(operators.includes(value)){ //Prevents from using two operators in a row
                if(operators.includes(lastCharacter)){
                    return;
                }
            }
            currentInput += value;
            screen.textContent = currentInput; //Updates calculator screen
        }
    });
});