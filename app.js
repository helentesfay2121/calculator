let firstNumber="";
let secondNumber="";
let operator="";
let displayScreen=document.querySelector(".display-screen")
 displayScreen.value="0";
let waitingForSecondNumber=false;
function add (a,b){
    return a+b;
}
function subtraction(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function division(a,b){
    if(b===0)
        return "cann't divide by zero"
    return a/b;
}
function modulo(a,b){
    return a%b;
}

function operate( operator,firstNumber,secondNumber){
    if( operator==="+"){
        return add(firstNumber,secondNumber) ;                                                                                                                                                                                                        
    }
     if( operator==="-"){
        return subtraction(firstNumber,secondNumber);                                                                                                                                                                                                         
    }
     if( operator==="*"){
        return multiply(firstNumber,secondNumber) ;                                                                                                                                                                                                        
    }
     if( operator==="/"){
        return division(firstNumber,secondNumber) ;                                                                                                                                                                                                        
    }
     if( operator==="%"){
        return modulo(firstNumber,secondNumber) ;                                                                                                                                                                                                        
    }

}
let numberbuttons =document.querySelectorAll(".number");
let operators=document.querySelectorAll(".operator")
let equal=document.querySelector(".equal")
let clear=document.querySelector(".clear")
numberbuttons.forEach(function(button) {
button.addEventListener("click" ,function(){    
     if(waitingForSecondNumber===false){
        const value=button.textContent;
        firstNumber += value;
        displayScreen.value=firstNumber;
    }
    else{
        const value=button.textContent;
         secondNumber += value;
         displayScreen.value= firstNumber + operator + secondNumber;
    }
})
})
operators.forEach(function(button){
button.addEventListener("click" ,function(){
    if(firstNumber===""){
        return ;
    }
    else{
        const value=button.textContent
        operator=value;
        displayScreen.value= firstNumber + operator;
        waitingForSecondNumber=true;
    }
})
})
equal.addEventListener("click", function(){
 if (firstNumber ===""  || secondNumber ==="" || operator ===""){
    return;
}
else{
    let num1=Number(firstNumber);
    let num2=Number(secondNumber);
    let result=operate( operator,num1,num2);
    displayScreen.value=result;
    firstNumber=result.toString();
    secondNumber="";
    operator="";
    waitingForSecondNumber=false;
 }
})
clear.addEventListener("click",function(){
firstNumber="";
secondNumber="";
operator="";
displayScreen.value ="0";
waitingForSecondNumber=false;
});
const decimalButton=document.querySelector(".decimal")
decimalButton.addEventListener("click",function(){
    if(waitingForSecondNumber===false){
        if(!firstNumber.includes(".")){
            firstNumber+=".";
            displayScreen.value =firstNumber;
        }
    }
    else{
        if(!secondNumber.includes(".")){
            secondNumber+=".";
            displayScreen.value =secondNumber;
        }
    }
});
const backspace=document.querySelector(".backspace");
backspace.addEventListener("click",function(){
    if(secondNumber!==""){
            secondNumber=secondNumber.slice(0,-1);
            displayScreen.value=firstNumber + operator +secondNumber;
        }
   else if(operator!==""){
            operator="";
            waitingForSecondNumber=false;
             displayScreen.value=firstNumber;
        }
    else if(firstNumber !==""){
               firstNumber=firstNumber.slice(0,-1);
                displayScreen.value=firstNumber;
            }
});
const square =document.querySelector(".square");
square.addEventListener("click", function(){
    if(secondNumber!==""){
        secondNumber=secondNumber**2;
        displayScreen.value=secondNumber;
    }
    else if( firstNumber!==""){
        firstNumber=firstNumber**2;
        displayScreen.value=firstNumber;
    }
})

