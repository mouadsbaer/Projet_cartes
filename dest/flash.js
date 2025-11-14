let select1 = document.getElementById('select1');
let section_storage = JSON.parse(localStorage.getItem('section')) || []; // Ajout de fallback
let ajouter_flashcarte = document.getElementById('ajouter_flashcarte');
let ajout_carte = document.getElementById('ajout_carte');
let contenair_sections = document.getElementById('contenair_sections');
let ajouter_img = document.getElementById('ajouter_img');
let contenair_creer_carte = document.getElementById('contenair_creer_carte');
let question_creation = document.getElementById('question_creation');
let question_champ = document.getElementById('question_champ');
let click_vrai = document.getElementById('click_vrai');
let click_faux = document.getElementById('click_faux');
let reponses = document.getElementsByClassName('reponse');
let supprimer_tout = document.getElementById('supprimer_tout');
let infos_carte_txt = JSON.parse(localStorage.getItem('carte_text')) || [];
let infos_carte_vf = JSON.parse(localStorage.getItem('carte_vf')) || [];
let quiz_debut = document.getElementById('quiz_debut');
let true_false = document.getElementById('true_false');
let text_question = document.getElementById('text_question');
let ajouter_q = document.getElementById('ajouter_q');
let ajouter_carte = document.getElementById('ajouter_carte');
let confirmer_q = document.getElementById('confirmer_q');
let confirmer_carte = document.getElementById('confirmer_carte');
let confirmer_carte2 = document.getElementById('confirmer_carte2');
let ajouter_img_icon = document.getElementById('ajouter_img_icon');
let ajouter_carte_vf = document.getElementById('ajouter_carte_vf');
let reponse_a; 
let carte_affiche = document.getElementById('carte_affiche');
let sec_quiz= document.getElementById('sec_quiz');
let affiche_quiz =document.getElementById('affiche_quiz');
const fileInput = document.getElementById('img_uploaded');
const imgElement = document.getElementById('img_file');
const selectElement = document.getElementById('type_q');

// Vérification que l'élément existe avant d'ajouter l'event listener
if (supprimer_tout) {
    supprimer_tout.addEventListener('click', () => {
        if (ajout_carte) {
            ajout_carte.style.display = 'none';
        }
    });
}

// Initialisation du select avec vérification
if (select1 && section_storage) {
    for(let i = 0; i < section_storage.length; i++) {
        select1.innerHTML += `<option value="${section_storage[i]}">${section_storage[i]}</option>`;
        if (sec_quiz) {
            sec_quiz.innerHTML += `<option value="${section_storage[i]}">${section_storage[i]}</option>`;
        }
    }
}

// CORRECTION: Affichage des cartes texte - utilisation correcte des données
if (contenair_sections && infos_carte_txt) {
    for(let i = 0; i < infos_carte_txt.length; i++) {
        const carte = infos_carte_txt[i];
        // CORRECTION: Utilisation correcte des réponses
        const reponsesArray = carte.tout_reponses || [];
        
        contenair_sections.innerHTML += `    
        <div class="bg-[#D9D9D9] rounded-tl-[30px] rounded-tr-[30px] w-[25%]">
            <img src="${carte.img}" alt="" class="w-[100%] rounded-tl-[30px] rounded-tr-[30px] h-[200px]">
            <p class="my-[10px] text-center font-bold text-[2.2vmin]">${carte.question} ?</p>
            <div class="bg-[#AB1113] py-[10px]">
                <div class="flex justify-between">
                    <p class="bg-[#FFFEFE]/90 m-[10px] text-center font-bold rounded-[10px] w-[220px] py-[15px]">A - ${reponsesArray[0] ? reponsesArray[0].valeur : ''}</p>
                    <p class="bg-[#FFFEFE]/90 m-[10px] text-center font-bold rounded-[10px] w-[220px] py-[15px]">B - ${reponsesArray[1] ? reponsesArray[1].valeur : ''}</p>
                </div>
                <div class="flex justify-between">
                    <p class="bg-[#FFFEFE]/90 m-[10px] text-center font-bold rounded-[10px] w-[220px] py-[15px]">C - ${reponsesArray[2] ? reponsesArray[2].valeur : ''}</p>
                    <p class="bg-[#FFFEFE]/90 m-[10px] text-center font-bold rounded-[10px] w-[220px] py-[15px]">D - ${reponsesArray[3] ? reponsesArray[3].valeur : ''}</p>
                </div>
            </div>
        </div>`;
    }
}

if (ajouter_flashcarte) {
    ajouter_flashcarte.addEventListener('click', () => {
        if (ajout_carte) {
            ajout_carte.style.display = 'block';
        }
    });
}

if (ajouter_q) {
    ajouter_q.addEventListener('click', () => {
        const question_champ_valeur = question_champ.value.trim();
        const valeurSelectionnee = selectElement.value;
        
        // Vérification de la question
        if(question_champ_valeur === '') {
            alert("Veuillez saisir une question valide !!");
            return;
        }
        
        // Vérification du type sélectionné
        if(valeurSelectionnee === 'Text') {
            if (text_question) text_question.style.display = 'block';
            if (true_false) true_false.style.display = 'none';
            ajouter_q.style.display = 'none';
        } else if(valeurSelectionnee === 'Vraie_Faux') {
            if (true_false) true_false.style.display = 'block';
            if (text_question) text_question.style.display = 'none';
            ajouter_q.style.display = 'none';
        } else {
            alert("Veuillez sélectionner un type de question !");
        }
    });
}

// Fonction pour charger l'image (factorisée)
function chargerImage() {
    if (fileInput && fileInput.files && fileInput.files[0]) {
        const file = fileInput.files[0];
        
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                if (imgElement) {
                    imgElement.src = e.target.result;
                }
            };
            
            reader.readAsDataURL(file);
            return true;
        } else {
            alert('Veuillez sélectionner un fichier image valide.');
            return false;
        }
    } else {
        alert('Veuillez sélectionner une image d\'abord.');
        return false;
    }
}

if (ajouter_img) {
    ajouter_img.addEventListener('click', function() {
        if(chargerImage() && question_creation) {
            question_creation.style.display = 'block';
        }
    });
}

if (ajouter_img_icon) {
    ajouter_img_icon.addEventListener('click', function() {
        if (ajout_carte) {
            ajout_carte.style.display = 'block';
        }
        chargerImage();
    });
}

if (click_vrai) {
    click_vrai.addEventListener('click', () => {
        if (click_faux) click_faux.style.display = 'none';
        click_vrai.style.transform = 'scale(1.3)';
        if (ajouter_carte_vf) ajouter_carte_vf.style.display = 'block';
        reponse_a = 'vrai';
    });
}

if (click_faux) {
    click_faux.addEventListener('click', () => {
        if (click_vrai) click_vrai.style.display = 'none';
        click_faux.style.transform = 'scale(1.3)';
        if (ajouter_carte_vf) ajouter_carte_vf.style.display = 'block';
        reponse_a = 'faux';
    });
}

let tab_carte_vf = [];

// Correction de la lecture localStorage
try {
    const storedVf = localStorage.getItem('carte_vf');
    if(storedVf !== null) {
        tab_carte_vf = JSON.parse(storedVf);
    }
} catch (error) {
    console.error('Erreur lecture carte_vf:', error);
}

if (ajouter_carte_vf) {
    ajouter_carte_vf.addEventListener('click', () => {
        let carte_vf = {
            img: imgElement ? imgElement.src : '',
            question: question_champ ? question_champ.value : '',
            type: selectElement ? selectElement.value : '',
            reponse: reponse_a,
        };
        tab_carte_vf.push(carte_vf);
        
        localStorage.setItem('carte_vf', JSON.stringify(tab_carte_vf));
        alert('Carte créée !');
        
        if (carte_affiche) {
            carte_affiche.innerHTML +=  `    
            <div class="bg-[#D9D9D9] rounded-tl-[30px] rounded-tr-[30px] w-[350px] m-20">
                <img src="${carte_vf.img}" alt="" class="w-[280px] rounded-tl-[30px] rounded-tr-[30px] h-[200px] p-[20px]">
                <p class="my-[10px] text-center font-bold text-[2.2vmin] ">${carte_vf.question} ?</p>
                <div class="bg-[#AB1113] h-[80px]">
                <p class="flex justify-center items-center bg-[#000000] border-2 border-[#000000] text-center text-[4.6vmin] h-[80px] w-[80px] rounded-[50%] text-gray-100" >?</p>
                </div>
            </div>`;
        }
    });
}

if (confirmer_carte) {
    confirmer_carte.addEventListener('click', () => {
        let toutesRemplies = true;
        
        for(let i = 0; i < reponses.length; i++) {
            if(reponses[i].value.trim() === '') {
                alert(`Veuillez saisir la réponse ${i+1}`);
                toutesRemplies = false;
                break;
            }
        }
        
        if(toutesRemplies) {
            if (confirmer_q) confirmer_q.style.display = 'block';
            confirmer_carte.style.display = 'none';
            if (confirmer_carte2) confirmer_carte2.style.display = 'block';
        } else {
            if (confirmer_q) confirmer_q.style.display = 'none';
            confirmer_carte.style.display = 'block';
            if (confirmer_carte2) confirmer_carte2.style.display = 'none';
        }
    });
}

let tabCarteText = [];

// CORRECTION: Lecture correcte du localStorage
try {
    const storedText = localStorage.getItem('carte_text');
    if(storedText !== null) {
        tabCarteText = JSON.parse(storedText);
    }
} catch (error) {
    console.error('Erreur parsing carte_text:', error);
    tabCarteText = [];
}

if (confirmer_carte2) {
    confirmer_carte2.addEventListener('click', () => {
        // CORRECTION: Vérification que confirmer_q existe et a une valeur
        if(!confirmer_q || confirmer_q.value === '' || confirmer_q.value <= 0 || confirmer_q.value > 4) {
            if(!confirmer_q || confirmer_q.value === '') {
                alert('Veuillez mentionner la question correcte !');
            } else {
                alert('Veuillez saisir un nombre entre 1 et 4 !');
            }
            return;
        }
        
        // CORRECTION: -1 pour l'index du tableau
        reponse_a = parseInt(confirmer_q.value) - 1;
        
        // Vérifier que l'index est valide
        if(reponse_a < 0 || reponse_a >= reponses.length) {
            alert('Index de réponse invalide !');
            return;
        }
        
        // Réinitialiser les couleurs d'abord
        for(let i = 0; i < reponses.length; i++) {
            reponses[i].style.background = '';
        }
        reponses[reponse_a].style.background = 'green';

        const tout_reponses = [];
        for(let i = 0; i < reponses.length; i++) {
            tout_reponses.push({
                index: i,
                valeur: reponses[i].value,
                est_correcte: i === reponse_a
            });
        }
        
        let carteText = {
            img: imgElement ? imgElement.src : '',
            question: question_champ ? question_champ.value : '',
            type: selectElement ? selectElement.value : '',
            tout_reponses: tout_reponses,
            reponse_correcte: reponse_a,
        };
        
        tabCarteText.push(carteText);
        console.log(tabCarteText);
        
        // CORRECTION: setItem au lieu de getItem
        localStorage.setItem('carte_text', JSON.stringify(tabCarteText));
        alert('Carte texte créée !');
    });
}
