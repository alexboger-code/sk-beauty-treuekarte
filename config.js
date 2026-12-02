// ===== Einstellungen pro Laden – nur hier anpassen =====
window.STEMPEL_CONFIG = {
  ladenName: "SK Beauty",          // erscheint auf der Karte
  logo: "logo-sk.svg",             // Logo auf der Karte (leer lassen für Stern)
  stempelZiel: 10,                 // Stempel bis zur Belohnung
  startStempel: 2,                 // Willkommensgeschenk: so viele Stempel hat jede neue Karte schon (einmalig)
  belohnung: "Ihre nächste Behandlung zum halben Preis", // was die Kundin bei vollem Stand bekommt
  // Kassen-PIN steht NICHT hier, nur ihr Hash (Klartext-PIN: lokale Datei stempelkarte-KASSEN-PIN.txt auf dem Desktop).
  // Neue PIN setzen: Hash mit Stempel.pinHash("NEUE-PIN") in der Browser-Konsole auf kasse.html erzeugen und hier eintragen.
  kassenPinHash: "nuw1pn1bsbgnz",
  geheimnis: "EFdUXPLG00G-cOYm6QXQZt6j", // signiert Stempel-Codes; nur einfacher Schutz, kein echter Fälschungsschutz
  tokenGueltigSek: 90,             // so lange ist ein Stempel-QR gültig
  // Adresse, unter der die Seiten erreichbar sind (ohne / am Ende).
  baseUrl: "https://alexboger-code.github.io/sk-beauty-treuekarte"
};
