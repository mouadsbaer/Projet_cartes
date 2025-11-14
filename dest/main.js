let sections = document.getElementById('sections');
let Ajouter_section = document.getElementById('Ajouter_section');
let titre_section = document.getElementById('titre_section');
let creer_section = document.getElementById('creer_section');
let annuler_section = document.getElementById('annuler_section');
let commencez_quiz = document.getElementById('commencez_quiz');
let afficher_quiz = document.getElementById('afficher_quiz');
let select1 = document.getElementById('select1');
let btns_reponse = document.querySelectorAll('.btn_reponse');
let abonnez = document.getElementById('abonnez');
let email = document.getElementById('email');
let user = document.getElementById('user');
let sec_quiz = document.getElementById('sec_quiz');


btns_reponse.forEach(button => {
    button.addEventListener('click' , function(){
        button.style.background = "green";
    });
});


Ajouter_section.addEventListener('click', function(){
    titre_section.style.display='block';
    creer_section.style.display='block';
    annuler_section.style.display='block';
    Ajouter_section.style.display= 'none';
});
annuler_section.addEventListener('click', function(){
    titre_section.style.display='none';
    creer_section.style.display='none';
    annuler_section.style.display='none';
    Ajouter_section.style.display= 'block';
});


let donnees;

    if(localStorage.section != null){
        donnees = JSON.parse(localStorage.section);
    }
    else{
        donnees = [];
    } 

creer_section.addEventListener('click', function(){
        sections.innerHTML += `<div class="bg-[#E72626] bg-center bg-cover py-13 rounded-[12px] w-[230px]"><p class="text-center text-[#000000] text-[3.8vmin] font-bold">${titre_section.value}</p></div>`;
        
        let titre_valeur = titre_section.value;
        donnees.push(titre_valeur);
        localStorage.setItem('section',    JSON.stringify(donnees)     );
        
        titre_section.value = '';
        
});

    let tab;
    if(localStorage.utilisateur != null){
        tab = JSON.parse(localStorage.utilisateur);
    }
    else{
        tab =[];
    }

abonnez.addEventListener('click', () => {
    let utilisateur ={
        user_value : user.value,
        email_value : email.value,
    }
    tab.push(utilisateur);
    localStorage.setItem('user', JSON.stringify(tab))
    user.value= '';
    email.value= '';
});


