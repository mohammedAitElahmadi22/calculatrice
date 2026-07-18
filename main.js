let div = document.querySelector('.nomber');
// let divv = document.querySelector('.oper');
tablue = ['+','-','*','/' ,'%']
function ajouterBtn(){
    
    for (let index = 0; index < 10; index++) {
        let button = document.createElement('button');
        if(index!=9){
        button.innerText = index+1;
        }else{
            button.innerText = 0;
        }
        button.addEventListener('click',()=>{
            affiche.value = affiche.value + button.innerText
        })
        div.append(button)
    }
    for (const key of tablue) {
        let button = document.createElement('button');
        button.innerText = key;
        button.className='op'
        button.addEventListener('click',()=>{
            affiche.value = affiche.value + button.innerText
        })
        div.append(button)
    }
    let egal = document.createElement('button');
        egal.innerText='=';
        egal.setAttribute('onclick' , "calc()")
        div.append(egal)
        egal.className='green'
     let button = document.createElement('button');
     button.innerHTML='<b>supremer</b>';
     button.addEventListener('click',()=>{
            affiche.value = ''
    })
    button.className='red'
        div.append(button)
     let buttonn = document.createElement('button');
     buttonn.innerHTML='<b><=</b>';
     buttonn.addEventListener('click',()=>{
            let a = affiche.value.split('');
            a.pop();
            affiche.value= a.join('');              
    })
        div.append(buttonn)
        buttonn.className='reed'
        
}
ajouterBtn();
function calc(){
  e=affiche.value;
  try{
    if(eval(e)!='Infinity'){
    affiche.value = eval(e);}else{
        affiche.value="DIVISION SUR 0 INCORRCET"
    }
}catch{
    affiche.value='ERROR';
  }
   
    
}



