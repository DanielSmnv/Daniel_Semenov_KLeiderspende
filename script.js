document.addEventListener("DOMContentLoaded", () => {
  const abholungRadio = document.getElementById("abholung");
  const geschaeftsstelleRadio = document.getElementById("geschaeftsstelle");
  const anschriftContainer = document.getElementById("anschrift-container");
  const spendenKnopf = document.getElementById("spendenKnopf");
  const form = document.getElementById("spendenForm");

  // Fehlermeldungen
  const vornameError = document.getElementById('vorname-error');
  const nachnameError = document.getElementById('nachname-error');
  const spendenartError = document.getElementById('spendenart-error');
  const spendelandError = document.getElementById('spendeland-error');
  const abgabeError = document.getElementById('abgabe-error');
  const strasseError = document.getElementById('strasse-error');
  const hausnummerError = document.getElementById('hausnummer-error');
  const plzError = document.getElementById('plz-error');
  const ortError = document.getElementById('ort-error');

  function checkAbholung() {
    if (abholungRadio.checked) {
      anschriftContainer.classList.remove("d-none");
    } else {
      anschriftContainer.classList.add("d-none");
    }
  }

  abholungRadio.addEventListener("change", checkAbholung);
  geschaeftsstelleRadio.addEventListener("change", checkAbholung);

  spendenKnopf.addEventListener("click", () => {
    let isValid = true;

    
    if (!form.vorname.value.trim()) {
      vornameError.textContent = "Bitte geben Sie Ihren Vornamen ein.";
      vornameError.style.display = "block";
      setTimeout(() => vornameError.style.display = "none", 5000);     
      isValid = false;
    } else vornameError.style.display = "none";

    // Nachname
    if (!form.nachname.value.trim()) {
      nachnameError.textContent = "Bitte geben Sie Ihren Nachnamen ein.";
      nachnameError.style.display = "block";
      setTimeout(() => nachnameError.style.display = "none", 5000);
      isValid = false;
    } else nachnameError.style.display = "none";

    // Spendenart
    const spendenChecks = form.querySelectorAll('input[type="checkbox"]');
    if (!Array.from(spendenChecks).some(chk => chk.checked)) {
      spendenartError.textContent = "Bitte mindestens eine Spendenart auswählen.";
      spendenartError.style.display = "block";
       setTimeout(() => spendenartError.style.display = "none", 5000);
      isValid = false;
    } else spendenartError.style.display = "none";

    // Wunschort
    if (!form.spendeland.value) {
      spendelandError.textContent = "Bitte wählen Sie einen Wunschort aus.";
      spendelandError.style.display = "block";
      setTimeout(() => spendelandError.style.display = "none", 5000);
      isValid = false;
    } else spendelandError.style.display = "none";

    // Abgabe
    if (!abholungRadio.checked && !geschaeftsstelleRadio.checked) {
      abgabeError.textContent = "Bitte wählen Sie eine Abgabeoption.";
      abgabeError.style.display = "block";
      setTimeout(() => abgabeError.style.display = "none", 5000);
      isValid = false;
    } else abgabeError.style.display = "none";

   // Anschrift prüfen nur bei Abholung
if (abholungRadio.checked) {
  const strasseInput = document.querySelector('[name="strasse"]');
  const hausnummerInput = document.querySelector('[name="hausnummer"]');
  const plzInput = document.querySelector('[name="plz"]');
  const ortInput = document.querySelector('[name="ort"]');

  if (!strasseInput.value.trim()) { 
    strasseError.textContent = "Bitte geben Sie Ihre Straße ein.";
    strasseError.style.display = "block"; 
    setTimeout(() => strasseError.style.display = "none", 5000); 
    isValid = false; 
  } else strasseError.style.display = "none";

  if (!hausnummerInput.value.trim()) { 
    hausnummerError.textContent = "Bitte geben Sie Ihre Hausnummer ein.";
    hausnummerError.style.display = "block"; 
    setTimeout(() => hausnummerError.style.display = "none", 5000); 
    isValid = false; 
  } else hausnummerError.style.display = "none";

  if (!plzInput.value.trim()) { 
    plzError.textContent = "Bitte geben Sie Ihre PLZ ein."; 
    plzError.style.display = "block"; 
    setTimeout(() => plzError.style.display = "none", 5000); 
    isValid = false; 
  } else if (!plzInput.value.startsWith("30")) { 
    plzError.textContent = "Sie müssen für eine Abholung in der Region Hannover wohnen!"; 
    plzError.style.display = "block"; 
    setTimeout(() => plzError.style.display = "none", 5000); 
    isValid = false; 
  } else plzError.style.display = "none";

  if (!ortInput.value.trim()) { 
    ortError.textContent = "Bitte geben Sie Ihren Ort ein.";
    ortError.style.display = "block"; 
    setTimeout(() => ortError.style.display = "none", 5000); 
    isValid = false; 
  } else ortError.style.display = "none";
}


    if (isValid) {
  const spendenDaten = {
    anrede: form.anrede.value,
    vorname: form.vorname.value,
    nachname: form.nachname.value,
    spendenarten: Array.from(form.querySelectorAll('input[type="checkbox"]:checked')).map(chk => chk.labels[0].innerText),
    spendeland: form.spendeland.value,
    abgabe: abholungRadio.checked ? "Abholung" : "Abgabe in Geschäftsstelle",
    strasse: form.strasse ? form.strasse.value : "",
    hausnummer: form.hausnummer ? form.hausnummer.value : "",
    plz: form.plz ? form.plz.value : "",
    ort: form.ort ? form.ort.value : ""
  };


  localStorage.setItem("spendenDaten", JSON.stringify(spendenDaten));
       window.location.href = "dankeschoen.html";
    }
  });
});