//let age=18;
//if(age>=18){
   // console.log(`you're adult`);
//}
//else{
   // console.log(`you're kid`);
//}
let time=9;
if(time<9){
    console.log(`Good Morning`);
}
else{
    console.log(`Good afternoon`)
}
let isstudent=false;
if(isstudent){
    console.log(`you're a student`);
}
else{
    console.log(`you're not a student`);
}
/*let age=25;
let haslicense=true;
if(age>=16){
    console.log(`you're old enough to drive`);
    if(haslicense){
        console.log(`you have your license`);
    }
    else{
        console.log(`you do not have license yet!`);
    }
}
else{
    console.log(`you must be 16+ to have license`)
}
    */
const mytext=document.getElementById("mytext");
const mysubmit=document.getElementById("mysubmit");
const resultelement=document.getElementById("resultelement");
let age;
mysubmit.onclick = function() {
    age=mytext.value;
    age=Number(age);
    if(age==0){
        resultelement.textContent=`you cannot enter to the site you are just born`;
   }
   else if(age>=101){
     resultelement.textContent=`you are too old for this site`;
   }
   else if(age>=18){
     resultelement.textContent=`you're old enough to enter this site`;
   }
   else if(age<0){
     resultelement.textContent=`you can not be below zero`;
   }
   
   else{
     resultelement.textContent=`you're not old enough to enter this site`;
   }
} 

   