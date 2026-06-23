
setInterval(()=>{
    const showTime = document.getElementById("showTime")
    const date = new Date();
    showTime.innerText = `Date & Time : ${date.toLocaleString()}`
},1000);



    
    function formValidation(){
        const formName = document.getElementById("formName").value;
        const formEmail = document.getElementById("formEmail").value;
        const formMassage = document.getElementById("formMassage").value;
        const formAlert = document.getElementById("formAlert");
        const contactForm = document.getElementById("contactForm");
        
        
        if(formName =="" || formName.length <= 2 ){
            formAlert.innerText = `Enter your Name please!`
            formAlert.className = `text-lg font-medium text-red-500`
        }else if(formEmail == "" || formEmail.length < 5 || !formEmail.includes("@") || !formEmail.includes(".")){
            formAlert.innerText = `Enter your valid Email please!`
            formAlert.className = `text-lg font-medium text-red-500`
        }else if(formMassage == "" || formEmail.length == 0){
            formAlert.innerText = `Enter your Massage please!`
            formAlert.className = `text-lg font-medium text-red-500`
        }else{
            formAlert.innerText = `Form submit successful`
            formAlert.className = `text-lg font-medium text-green-500`
            contactForm.reset();
        }
        
        
    }


