// Gemeinsame Hilfen für Karte und Kasse
(function () {
  const C = window.STEMPEL_CONFIG;

  // Einfacher, synchroner Hash (FNV-1a, zweimal gemischt). Kein Krypto-Schutz – crypto.subtle
  // fehlt auf http-Seiten im WLAN, darum bewusst simpel. Für den Echtbetrieb serverseitig prüfen.
  function hash(str) {
    let h1 = 0x811c9dc5, h2 = 0x01000193 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619);
      h2 = Math.imul(h2 ^ (c + i), 2246822519);
    }
    return ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36));
  }

  function pinHash(pin) { return hash("pin|" + C.geheimnis + "|" + String(pin)); }
  function checkPin(pin) { return !!pin && pinHash(pin) === C.kassenPinHash; }

  function sign(ts, nonce) { return hash(C.geheimnis + "|" + ts + "|" + nonce).slice(0, 12); }

  function makeToken() {
    const ts = Math.floor(Date.now() / 1000);
    const nonce = Math.random().toString(36).slice(2, 8);
    return ts + "." + nonce + "." + sign(ts, nonce);
  }

  // Ergebnis: {ok:true, id} oder {ok:false, grund}
  function checkToken(tok) {
    const p = String(tok || "").split(".");
    if (p.length !== 3) return { ok: false, grund: "Ungültiger Code." };
    const [ts, nonce, sig] = p;
    if (sign(ts, nonce) !== sig) return { ok: false, grund: "Ungültiger Code." };
    const alter = Math.floor(Date.now() / 1000) - Number(ts);
    if (alter > C.tokenGueltigSek || alter < -120) return { ok: false, grund: "Dieser Stempel-Code ist abgelaufen. Bitte einen neuen zeigen lassen." };
    return { ok: true, id: ts + "." + nonce };
  }

  function qrSvg(text, px) {
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    const n = qr.getModuleCount(), q = 4, size = n + q * 2;
    let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + q},${r + q}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${px}" height="${px}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#0b0f17"/></svg>`;
  }

  window.Stempel = { makeToken, checkToken, qrSvg, pinHash, checkPin, C };
})();
