'use strict';

function verifier(champ, message) {
  const zoneErreur = document.querySelector(`#err-${champ.id}`);
  if (zoneErreur) {
    zoneErreur.textContent = message;
  }
  champ.setAttribute('aria-invalid', message ? 'true' : 'false');
  return message === '';
}

function validerEmail(valeur) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur.trim());
}

function validerMotDePasse(valeur) {
  return valeur.length >= 8 && /\d/.test(valeur);
}

document.addEventListener('DOMContentLoaded', () => {
  const formulaireConnexion = document.querySelector('#connexion');
  const formulaireInscription = document.querySelector('#inscription');

  if (formulaireConnexion) {
    formulaireConnexion.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = formulaireConnexion.querySelector('#email');
      const password = formulaireConnexion.querySelector('#password');

      const emailValide = verifier(email, validerEmail(email.value) ? '' : 'Adresse e-mail invalide');
      const passwordValide = verifier(password, password.value.trim() ? '' : 'Veuillez saisir votre mot de passe');

      if (emailValide && passwordValide) {
        window.location.href = 'dashboard.html';
      }
    });
  }

  if (formulaireInscription) {
    formulaireInscription.addEventListener('submit', (e) => {
      e.preventDefault();
      const nom = formulaireInscription.querySelector('#nom');
      const email = formulaireInscription.querySelector('#email');
      const password = formulaireInscription.querySelector('#password');
      const confirmation = formulaireInscription.querySelector('#confirmation');

      const nomValide = verifier(nom, nom.value.trim().length >= 2 ? '' : 'Le nom doit contenir au moins 2 caractères');
      const emailValide = verifier(email, validerEmail(email.value) ? '' : 'Adresse e-mail invalide');
      const passwordValide = verifier(password, validerMotDePasse(password.value) ? '' : '8 caractères minimum, dont un chiffre');
      const confirmationValide = verifier(
        confirmation,
        confirmation.value === password.value && confirmation.value !== ''
          ? ''
          : 'Les mots de passe ne correspondent pas'
      );

      if (nomValide && emailValide && passwordValide && confirmationValide) {
        window.location.href = 'dashboard.html';
      }
    });
  }

  document.querySelectorAll('form input').forEach((champ) => {
    champ.addEventListener('input', () => {
      if (champ.getAttribute('aria-invalid') === 'true') {
        champ.setAttribute('aria-invalid', 'false');
        const message = document.querySelector(`#err-${champ.id}`);
        if (message) message.textContent = '';
      }
    });
  });
});
