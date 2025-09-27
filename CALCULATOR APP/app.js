var input = document.getElementById("inputResult");

function deleteNum(){
    input.value=input.value.slice(0,-2);
}
function clrAll(){
    input.value="";
}
function square(){
    input.value=input.value*input.value
}
function equal(){
    input.value=eval(input.value)

}
function getValue(value){
    input.value=input.value + value;
}
function getValue(val) {
    var lastChar = inputResult.value.slice(-1); 

    
    var operators = ["+", "-", "*", "/", "%", "."];

    if (operators.includes(val) && operators.includes(lastChar)) {
        return;
    }

    inputResult.value += val;
}
