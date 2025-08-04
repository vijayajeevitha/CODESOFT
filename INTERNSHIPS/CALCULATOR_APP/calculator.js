let input=document.getElementById("display")
function Calculator(value){

    input.value+=value;
    
}
function clearDisplay(){
    input.value="";
}
function calculation(){
    try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}


