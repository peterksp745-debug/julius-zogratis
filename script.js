const form = document.getElementById('checkForm');
const phone = document.getElementById('phone');
const result = document.getElementById('result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = phone.value.trim();
  const normalized = value.replace(/[\s().-]/g, '');

  if (!/^\+[1-9]\d{7,14}$/.test(normalized)) {
    result.hidden = false;
    result.textContent = 'Vérifie le format : utilise le format international, par exemple +243XXXXXXXXX.';
    return;
  }

  result.hidden = false;
  result.innerHTML = '<strong>Statut officiel : non vérifié.</strong><br>' +
    'Ce site ne peut pas interroger WhatsApp ni déterminer si ce compte est banni. ' +
    'Ouvre l’application WhatsApp officielle pour lire le message affiché et, si proposé, demander un réexamen. ' +
    '<br><br><strong>Confidentialité :</strong> le numéro saisi est traité uniquement dans cette page et n’est pas transmis.';
});
