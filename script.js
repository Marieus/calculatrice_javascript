

/* Afficheur */
 const afficheur = document.getElementById('afficheur');

/* Boutons Calculatrice */ 
const bouton1 = document.getElementById('form-calculatrice-1');
const bouton2 = document.getElementById('form-calculatrice-2');
const bouton3 = document.getElementById('form-calculatrice-3');
const bouton4 = document.getElementById('form-calculatrice-4');
const bouton5 = document.getElementById('form-calculatrice-5');
const bouton6 = document.getElementById('form-calculatrice-6');
const bouton7 = document.getElementById('form-calculatrice-7');
const bouton8 = document.getElementById('form-calculatrice-8');
const bouton9 = document.getElementById('form-calculatrice-9');
const bouton0 = document.getElementById('form-calculatrice-0');
const boutonplus = document.getElementById('form-calculatrice-plus');
const boutonminus = document.getElementById('form-calculatrice-minus');
const boutonmultiply = document.getElementById('form-calculatrice-multiply');
const boutondivide = document.getElementById('form-calculatrice-divide');
const boutonequal = document.getElementById('form-calculatrice-equal')


bouton1.addEventListener('click', function() {
   afficheur.value = afficheur.value + '1';
});
bouton2.addEventListener('click', function() {
   afficheur.value = afficheur.value + '2';
});
bouton3.addEventListener('click', function() {
   afficheur.value = afficheur.value + '3';
});
bouton4.addEventListener('click', function() {
   afficheur.value = afficheur.value + '4';
});
bouton5.addEventListener('click', function() {
   afficheur.value = afficheur.value + '5';
});
bouton6.addEventListener('click', function() {
   afficheur.value = afficheur.value + '6';
});
bouton7.addEventListener('click', function() {
   afficheur.value = afficheur.value + '7';
});
bouton8.addEventListener('click', function() {
   afficheur.value = afficheur.value + '8';
});
bouton9.addEventListener('click', function() {
   afficheur.value = afficheur.value + '9';
});
bouton0.addEventListener('click', function() {
   afficheur.value = afficheur.value + '0';
});
boutonplus.addEventListener('click', function() {
   afficheur.value = afficheur.value + '+';
});
boutonminus.addEventListener('click', function() {
   afficheur.value = afficheur.value + '-';
});
boutonmultiply.addEventListener('click', function() {
   afficheur.value = afficheur.value + '*';
});
boutondivide.addEventListener('click', function() {
   afficheur.value = afficheur.value + '/';
});
boutonequal.addEventListener('click', function() {
    afficheur.value = eval(afficheur.value)
});
const boutonDel = document.getElementById('form-calculatrice-del');

boutonDel.addEventListener('click', function() {
    afficheur.value = ''
});