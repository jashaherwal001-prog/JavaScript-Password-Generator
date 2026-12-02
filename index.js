let inputSlider=document.getElementById("inputSlider");
let slidervalue=document.getElementById("sliderValue");
let passbox=document.getElementById("passBox");
let lowercase=document.getElementById("lowercase");
let uppercase=document.getElementById("uppercase");
let numbers=document.getElementById("numbers");
let symbols=document.getElementById("symbols");
let genBtn=document.getElementById("genBtn");
let textcopy=document.getElementById("textcopy");
let span=document.querySelector(".span");
//showimg input slider value;
slidervalue.innerText=inputSlider.value;
inputSlider.addEventListener('input',()=>{ 
    slidervalue.innerText=inputSlider.value;
});

let upperchar='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let lowerchar='abcdefghijklmnopqrstuvwxyz';
let allnumber="1234567890";
let allsymbol='~`@#$%^&*()'
//function to generate Password;
genBtn.addEventListener("click",()=>{
    passbox.value=generatepassword();
})
//function to generate password;
function generatepassword(){
    let genpassword="";
    let allchar="";
    allchar += lowercase.checked?lowerchar :"";
    allchar += uppercase.checked?upperchar :"";
    allchar += numbers.checked?allnumber :"";
    allchar += symbols.checked?allsymbol :"";

    if(allchar == ""|| allchar.length==0){
        return genpassword;
    }
    let i=1;
    while(i<=inputSlider.value){
    genpassword +=allchar.charAt(Math.floor(Math.random()*allchar.length));
        i++;
    }
return genpassword;
}
textcopy.addEventListener("click",()=>{
    if(passbox.value!==""||passbox.length==0){
    navigator.clipboard.writeText(passbox.value);//this will copy it to the clipboard
      setTimeout(()=>{
        span.textContent="Text copied";
        textcopy.style.display="none";
         textcopy.style.display="block";
    },3000);
   
    }

  
})