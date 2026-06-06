const charcount=document.getElementById('char-count');
const textInput=document.getElementById('text-input');
textInput.addEventListener('input',()=>{
    const text=textInput.value;
    charcount.textContent=`Character Count: ${text.length}`;
    if(text.length>0){
        charcount.style.color='green';
    }else{
        charcount.style.color='red';
    }
    if(text.length>100){
        charcount.style.color='blue';
    }  
})