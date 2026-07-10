const inputStoreName = "name";
const myHeader = document.querySelector("h1");
const myButton = document.querySelector(".btncls");

function setPersonalizedHeader(){
    const userInput = prompt("あなたの名前を入力して下さい");
    if(!userInput){
        setPersonalizedHeader();
    }
    else{
        myHeader.textContent = userInput;
        localStorage.setItem(inputStoreName,userInput);
    }
}

if(!localStorage.getItem(inputStoreName)){
    setPersonalizedHeader();
}
else{
    myHeader.textContent = localStorage.getItem(inputStoreName);
}

myButton.addEventListener("click",setPersonalizedHeader);