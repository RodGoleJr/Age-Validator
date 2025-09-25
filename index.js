const myText = document.getElementById("myText");
const myButton = document.getElementById("myButton");
const myPrompt = document.getElementById("myPrompt");

let age;

myButton.onclick = function() {
    if (myText.value == "") {
        myPrompt.textContent = `Input a number.`;
    } else {
        age = Number(myText.value);
        
        if (age >= 100) {
            myPrompt.textContent = `You are too old to enter.`;
        } else if(age == 0){
            myPrompt.textContent = `You just born, you can't enter.`;
        } else if(age < 0){
            myPrompt.textContent = `Your age can't be below 0.`;
        } else if(age >= 18){
            myPrompt.textContent = `You can enter`;
        } else{
            myPrompt.textContent = `You can't enter, you must be at least 18+. `;
        }
    
    } 
}