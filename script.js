const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
let tab_contact=[]; //variable globale//
const tbody = document.getElementById("liste_contact");
const indice_modifier =document.getElementById("indice");

btn.onclick=function(){
    if(prenom.value.trim() ==""|| nom.value.trim() ==""||tel.value.trim() =="")//trim permet de supprimer les espaces inutiles//
    {
        alert("Tous les champs sont obligatoires")
    }
    else{
        let c ={
            prenom:prenom.value.trim(),
            nom:nom.value.trim(),
            tel:tel.value.trim()
        };
        if(indice_modifier.value==""){
            tab_contact.push(c);    //push ajoute un element au niveau du tableau//
        }else{
            tab_contact[indice_modifier.value]=c;
             btn.innerText="Ajouter";
            indice_modifier.value="";
            btn.classList.remove("btn-warning");
            btn.classList.add("btn-succes");
        }
        remplir_Table();
        prenom.value="";
        nom.value="";
        tel.value="";
    }
}
//variable locale:ce qui se trouve dans la fonction//
//variable globale: en dehors de la fonction//
//syntaxe d'une fonction:function nom de la fonction(parametres){corps de la fonction}//
function remplir_Table(){ 
    tbody.innerHTML ="";
    tab_contact.forEach((contact,indice) => {
        tbody.innerHTML +=`<tr>
                            <td>${indice+1}</td>
                            <td>${contact.prenom}</td>
                            <td>${contact.nom}</td>
                            <td>${contact.tel}</td>
                            <td>
                                <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact(`${indice}`)">🖍️</button>
                                <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact(`${indice}`)">❌</button>
                            </td>
                        </tr>`;
        
    });

}
function supprimer_contact(position){
    if (confirm(`Voulez vous supprimer ce contact?`)){
        tab_contact.splice(position,1);
        remplir_Table();
    }

}
function modifier_contact(position){
    indice_modifier.value=position;
    prenom.value=tab_contact[position].prenom;
    nom.value[position].nom;
    tel.value=tab_contact[position].tel;
    btn.innerText="Mettre à jour";
    btn.classList.remove("btn-success");
    btn.classList.add("btn-warning");
}