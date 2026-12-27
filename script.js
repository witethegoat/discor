// ===== COPIE DE L'EMAIL =====
var emailInput = document.getElementById('emailInput');
var copyEmailBtn = document.getElementById('copyEmailBtn');
var emailHint = document.getElementById('emailHint');

copyEmailBtn.addEventListener('click', function () {
  var email = emailInput.value.trim();

  if (email === '') {
    emailHint.textContent = '⚠️ Écris d’abord ton adresse mail !';
    emailHint.className = 'hint';
    emailInput.focus();
    return;
  }

  if (email.indexOf('@') === -1) {
    emailHint.textContent = '⚠️ Il manque le @ dans ton adresse...';
    emailHint.className = 'hint';
    return;
  }

  // Copie dans le presse-papier (avec fallback pour anciens navigateurs)
  function onSuccess() {
    copyEmailBtn.textContent = '✅ Copié ! Colle-le sur Discord';
    copyEmailBtn.classList.add('done');
    emailHint.textContent = 'Parfait maintenant, descends à l’étape 2 👇';
    emailHint.className = 'hint success';

    // Scroll fluide vers l'étape 2
    setTimeout(function () {
      document.getElementById('etape2').scrollIntoView({ behavior: 'smooth' });
    }, 800);

    // Reset du bouton après 4 secondes
    setTimeout(function () {
      copyEmailBtn.textContent = '📋 Copier mon mail';
      copyEmailBtn.classList.remove('done');
    }, 4000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(onSuccess);
  } else {
    // Fallback pour HTTP local / vieux navigateurs
    emailInput.select();
    document.execCommand('copy');
    onSuccess();
  }
});

// Entrée clavier = copier
emailInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') copyEmailBtn.click();
});

// ===== ANIMATION D'APPARITION AU SCROLL =====
var sections = document.querySelectorAll('.section');

function checkVisibility() {
  for (var i = 0; i < sections.length; i++) {
    var rect = sections[i].getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      sections[i].classList.add('visible');
    }
  }
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

// ===== COMPTEUR URGENCE (fausse Urgence douce) =====
// Montre depuis combien de temps la page est ouverte → incite à agir vite
var startTime = Date.now();
var badge = document.querySelector('.badge');

setInterval(function () {
  var elapsed = Math.floor((Date.now() - startTime) / 1000);
  if (elapsed < 5) return;
  var min = Math.floor(elapsed / 60);
  var sec = elapsed % 60;
  if (sec < 10) sec = '0' + sec;
  badge.textContent = '⚡ Ça fait ' + min + ':' + sec + ' que tu lis ça — vas-y, lance-toi !';
}, 1000);// ===== COPIER TOUT LE TUTO POUR DISCORD =====
var copyTutorialBtn = document.getElementById('copyTutorialBtn');
var tutorialHint = document.getElementById('tutorialHint');

copyTutorialBtn.addEventListener('click', function () {
  var tutorialText =
    "📬 COMMENT ME DONNER ACCÈS À TA BOÎTE MAIL (3 min chrono)\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
    "1️⃣ Ouvre ce lien (connecte-toi à ton compte Google) :\n" +
    "👉 https://myaccount.google.com/apppasswords\n\n" +
    "2️⃣ Si on te demande : Compte Google → Sécurité → Mots de passe des applications\n\n" +
    "3️⃣ Dans « Nom de l'application », tape : Mail Access\n\n" +
    "4️⃣ Clique sur « Créer » → Google génère un code de 16 caractères\n" +
    "(genre : abcd efgh ijkl mnop)\n\n" +
    "5️⃣ Envoie-moi ce code + ton adresse mail. C'est fini ! 🎉\n\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "✅ Ton mot de passe principal Gmail n'est jamais partagé\n" +
    "🔄 Tu peux révoquer l'accès en 10 secondes à tout moment\n" +
    "🗑️ Je pourrai lire/trier/supprimer tes mails, rien de plus";

  function onSuccess() {
    copyTutorialBtn.textContent = '✅ Copié ! Colle-le sur Discord';
    copyTutorialBtn.classList.add('done');
    tutorialHint.textContent = 'Parfait, plus qu’à le coller dans notre conversation 😎';
    tutorialHint.className = 'hint success';

    setTimeout(function () {
      copyTutorialBtn.textContent = '📋 Copier tout le tuto pour Discord';
      copyTutorialBtn.classList.remove('done');
    }, 4000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tutorialText).then(onSuccess);
  } else {
    // Fallback
    var textarea = document.createElement('textarea');
    textarea.value = tutorialText;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    onSuccess();
  }
});