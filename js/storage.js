/* StudiumGo — lokale opslag: voortgang, spaced repetition, streaks, instellingen. */
(function () {
  "use strict";

  var KEY = "studium.v1";
  var ACCOUNTS_KEY = "studium.accounts.v1";
  var ACTIVE_KEY = "studium.active.v1";
  var DAY = 86400000;
  var activeId = null;

  // Per account een eigen opslagruimte; zonder account = gastprofiel.
  function storageKey() { return activeId ? "studium.user." + activeId : KEY; }
  function setActive(id) { activeId = id || null; }
  function getActive() { return activeId; }

  function accountList() {
    try {
      var raw = localStorage.getItem(ACCOUNTS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  function writeAccountList(list) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function activeAccount() {
    var id = null;
    try { id = localStorage.getItem(ACTIVE_KEY); } catch (e) {}
    var list = accountList();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function setActiveAccountId(id) {
    try {
      if (id) localStorage.setItem(ACTIVE_KEY, id);
      else localStorage.removeItem(ACTIVE_KEY);
    } catch (e) {}
  }

  function defaults() {
    return {
      version: 2,
      reviews: {},
      stats: { studied: 0, correct: 0, wrong: 0, sessions: 0, minutes: 0, bestAccuracy: 0, points: 0 },
      streak: { count: 0, best: 0, lastDay: 0, totalDays: 0 },
      achievements: {},
      errors: [],
      custom: [],
      corrections: {},
      settings: {
        theme: "dark",
        macrons: true,
        sound: true,
        direction: "both",
        pageSize: 15,
        minutes: 5,
        weakOnly: false,
        year: 1,
        book: "pegasus-1",
        caput: "all",
        from: 1,
        to: 12,
        wordFrom: 1,
        wordTo: 0
      }
    };
  }

  function isObject(value) { return !!value && typeof value === "object" && !Array.isArray(value); }

  // Zelfde normalisatie als in de app: streepjes en macrons weg, alleen letters.
  function normLatin(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  }

  function normalize(input) {
    var base = defaults();
    if (!isObject(input)) return base;
    if (isObject(input.reviews)) base.reviews = input.reviews;
    if (isObject(input.stats)) Object.assign(base.stats, input.stats);
    if (isObject(input.streak)) Object.assign(base.streak, input.streak);
    if (isObject(input.achievements)) base.achievements = input.achievements;
    if (Array.isArray(input.errors)) base.errors = input.errors.slice(-200);
    if (Array.isArray(input.custom)) base.custom = input.custom;
    if (isObject(input.corrections)) base.corrections = input.corrections;
    if (isObject(input.settings)) Object.assign(base.settings, input.settings);
    // Oude bestanden zonder punten: schat uit correcte antwoorden.
    if (typeof base.stats.points !== "number") base.stats.points = base.stats.correct * 10;
    return base;
  }

  function isValidProfile(data) {
    return isObject(data) &&
      (isObject(data.reviews) || isObject(data.stats) || isObject(data.settings) ||
        Array.isArray(data.custom) || Array.isArray(data.errors) || isObject(data.corrections));
  }

  function read() {
    var raw = null;
    try { raw = localStorage.getItem(storageKey()); } catch (e) { return defaults(); }
    if (!raw) return defaults();
    try { return normalize(JSON.parse(raw)); } catch (e) { return defaults(); }
  }

  function write(data) {
    try { localStorage.setItem(storageKey(), JSON.stringify(data)); } catch (e) { /* volle opslag */ }
    return data;
  }

  function dayNumber() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
  }

  function getSettings() { return read().settings; }

  function setSetting(key, value) {
    var data = read();
    data.settings[key] = value;
    write(data);
    return value;
  }

  function getStats() { return read().stats; }

  function addPoints(points) {
    var data = read();
    data.stats.points = (Number(data.stats.points) || 0) + Math.max(0, Number(points) || 0);
    write(data);
    return data.stats.points;
  }

  function getReview(id) {
    var r = read().reviews[id];
    return r || { ease: 2.5, interval: 0, due: 0, reps: 0, lapses: 0, last: 0 };
  }

  function getReviews() { return read().reviews; }

  // Eenvoudige SM-2-achtige herhaling.
  function review(id, correct) {
    var data = read();
    var r = data.reviews[id] || { ease: 2.5, interval: 0, due: 0, reps: 0, lapses: 0, last: 0 };
    var now = Date.now();

    if (correct) {
      r.reps += 1;
      r.ease = Math.min(3.0, r.ease + 0.05);
      if (r.reps === 1) r.interval = 1;
      else if (r.reps === 2) r.interval = 3;
      else r.interval = Math.max(1, Math.round(r.interval * r.ease));
      r.due = now + r.interval * DAY;
      data.stats.correct += 1;
    } else {
      r.lapses += 1;
      r.reps = 0;
      r.interval = 0;
      r.ease = Math.max(1.3, r.ease - 0.2);
      r.due = now;
      data.stats.wrong += 1;
      var found = false;
      for (var i = 0; i < data.errors.length; i++) {
        if (data.errors[i].id === id) { data.errors[i].count += 1; data.errors[i].last = now; found = true; break; }
      }
      if (!found) data.errors.push({ id: id, count: 1, last: now });
    }
    r.last = now;
    data.reviews[id] = r;
    data.stats.studied += 1;
    write(data);
    return r;
  }

  function isMastered(id) {
    var r = getReview(id);
    return r.reps >= 3 && r.interval >= 7;
  }

  function masteredCount(ids) {
    var reviews = read().reviews;
    var n = 0;
    for (var i = 0; i < ids.length; i++) {
      var r = reviews[ids[i]];
      if (r && r.reps >= 3 && r.interval >= 7) n++;
    }
    return n;
  }

  function dueCount(ids) {
    var reviews = read().reviews;
    var now = Date.now();
    var n = 0;
    for (var i = 0; i < ids.length; i++) {
      var r = reviews[ids[i]];
      if (!r || r.due <= now) n++;
    }
    return n;
  }

  function finishSession(seconds, accuracy) {
    var data = read();
    data.stats.sessions += 1;
    data.stats.minutes += Math.round(seconds / 60);
    if (accuracy > data.stats.bestAccuracy) data.stats.bestAccuracy = accuracy;
    var day = dayNumber();
    if (data.streak.lastDay !== day) {
      data.streak.count = data.streak.lastDay === day - 1 ? data.streak.count + 1 : 1;
      data.streak.lastDay = day;
      data.streak.totalDays += 1;
      if (data.streak.count > data.streak.best) data.streak.best = data.streak.count;
    }
    write(data);
    return data.streak;
  }

  function getStreak() { return read().streak; }

  function getErrors() { return read().errors; }

  function clearErrors() {
    var data = read();
    data.errors = [];
    write(data);
  }

  function getCustom() { return read().custom; }

  function addCustom(latin, dutch, caput, extra) {
    var data = read();
    var entry = {
      id: "c-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      latin: latin,
      dutch: dutch,
      caput: caput || 99
    };
    if (extra && typeof extra === "object") {
      entry.number = Number(extra.number) || 0;
      entry.gen = String(extra.gen || "");
      entry.pos = String(extra.pos || "zn.");
    }
    data.custom.push(entry);
    write(data);
    return entry;
  }

  function replaceCustom(list) {
    var data = read();
    data.custom = Array.isArray(list) ? list : [];
    write(data);
  }

  function removeCustom(id) {
    var data = read();
    var removed = data.custom.filter(function (c) { return c.id === id; });
    data.custom = data.custom.filter(function (c) { return c.id !== id; });
    delete data.reviews[id];
    removed.forEach(function (c) { delete data.corrections[normLatin(c.latin)]; });
    data.errors = data.errors.filter(function (e) { return e.id !== id; });
    write(data);
  }

  // Correcties op de woordenlijst: key = genormaliseerd Latijn, waarde = juiste NL.
  function getCorrections() { return read().corrections; }

  function getCorrection(key) {
    var k = String(key || "").toLowerCase();
    return read().corrections[k] || "";
  }

  function setCorrection(key, dutch) {
    var data = read();
    var k = String(key || "").toLowerCase();
    var value = String(dutch || "").trim();
    if (!k) return "";
    if (value) data.corrections[k] = value;
    else delete data.corrections[k];
    write(data);
    return value;
  }

  function correctionCount() {
    return Object.keys(read().corrections).length;
  }

  var ACHIEVEMENTS = [
    { id: "eerste", ico: "🌱", title: "Eerste pas", desc: "Rond je eerste sessie af" },
    { id: "tien", ico: "🔟", title: "Tien woorden", desc: "Beheers 10 woorden" },
    { id: "vijftig", ico: "🏛️", title: "Vijftig woorden", desc: "Beheers 50 woorden" },
    { id: "honderd", ico: "🏆", title: "Honderd woorden", desc: "Beheers 100 woorden" },
    { id: "perfect", ico: "💯", title: "Foutloos", desc: "Haal 100% in een sessie" },
    { id: "streak3", ico: "🔥", title: "Drie dagen", desc: "Studieer 3 dagen op rij" },
    { id: "streak7", ico: "🌟", title: "Week lang", desc: "Studieer 7 dagen op rij" },
    { id: "stamtijd", ico: "⚔️", title: "Stamtijden", desc: "Oefen je eerste stamtijd" },
    { id: "eigen", ico: "✍️", title: "Eigen woord", desc: "Voeg een eigen woord toe" },
    { id: "caput", ico: "📖", title: "Caput gesloten", desc: "Beheers een heel caput" }
  ];

  function getAchievements() { return read().achievements; }

  function unlock(id) {
    var data = read();
    if (data.achievements[id]) return null;
    data.achievements[id] = Date.now();
    write(data);
    for (var i = 0; i < ACHIEVEMENTS.length; i++) if (ACHIEVEMENTS[i].id === id) return ACHIEVEMENTS[i];
    return null;
  }

  function accountCopy(a) {
    if (!a) return null;
    return {
      id: String(a.id || ""), name: String(a.name || ""), year: Number(a.year) || 1,
      salt: a.salt || "", hash: a.hash || "", created: Number(a.created) || Date.now()
    };
  }

  function exportData() {
    var current = normalize(read());
    var account = accountCopy(activeAccount());
    var profiles = [];
    try {
      profiles = accountList().map(function (a) {
        var raw = localStorage.getItem("studium.user." + a.id);
        var data = raw ? normalize(JSON.parse(raw)) : defaults();
        return { account: accountCopy(a), data: data };
      });
    } catch (e) { profiles = []; }
    if (!profiles.length && account) profiles = [{ account: account, data: current }];
    return JSON.stringify({
      app: "StudiumGo",
      schema: 2,
      exportedAt: new Date().toISOString(),
      account: account,
      data: current,
      profiles: profiles
    }, null, 2);
  }

  function importData(json) {
    var input;
    try { input = JSON.parse(json); }
    catch (e) { throw new Error("Dit is geen geldig JSON-bestand."); }
    if (!isObject(input)) throw new Error("Geen geldig StudiumGo-backupbestand.");

    // Nieuwe backups bevatten alle profielen en accountgegevens.
    if (input.app === "StudiumGo" && Number(input.schema) >= 2) {
      var incoming = Array.isArray(input.profiles) ? input.profiles : [];
      var valid = incoming.filter(function (p) {
        return isObject(p) && isObject(p.account) && p.account.id && isValidProfile(p.data);
      });
      if (!valid.length && isValidProfile(input.data)) {
        valid = [{ account: input.account || { id: getActive() || "import", name: "Geïmporteerd", year: 1 }, data: input.data }];
      }
      if (!valid.length) throw new Error("Geen geldig StudiumGo-backupbestand.");

      var existing = accountList();
      valid.forEach(function (p) {
        var a = accountCopy(p.account);
        if (!a.id) return;
        var found = null;
        for (var i = 0; i < existing.length; i++) if (String(existing[i].id) === a.id) { found = existing[i]; break; }
        if (found) found.year = a.year;
        else existing.push(a);
        try { localStorage.setItem("studium.user." + a.id, JSON.stringify(normalize(p.data))); } catch (e) {}
      });
      writeAccountList(existing);

      var target = accountCopy(input.account);
      if (!target || !target.id) target = accountCopy(valid[0].account);
      if (target && target.id) {
        setActiveAccountId(target.id);
        setActive(target.id);
      }
      return { profiles: valid.length, name: target ? target.name : "" };
    }

    // Oude backups: alleen de huidige voortgang, met accountjaar meenemen.
    if (isValidProfile(input)) {
      write(normalize(input));
      var account = activeAccount();
      var year = Number(input.settings && input.settings.year) || 0;
      if (account && year >= 1 && year <= 6) {
        var all = accountList();
        for (var j = 0; j < all.length; j++) {
          if (all[j].id === account.id) { all[j].year = year; break; }
        }
        writeAccountList(all);
      }
      return { profiles: 1, name: account ? account.name : "" };
    }
    throw new Error("Geen geldig StudiumGo-backupbestand.");
  }

  function reset() {
    try { localStorage.removeItem(storageKey()); } catch (e) {}
  }

  window.StudiumStorage = {
    KEY: KEY,
    DAY: DAY,
    ACHIEVEMENTS: ACHIEVEMENTS,
    setActive: setActive,
    getActive: getActive,
    read: read,
    write: write,
    dayNumber: dayNumber,
    getSettings: getSettings,
    setSetting: setSetting,
    getStats: getStats,
    addPoints: addPoints,
    getReview: getReview,
    getReviews: getReviews,
    review: review,
    isMastered: isMastered,
    masteredCount: masteredCount,
    dueCount: dueCount,
    finishSession: finishSession,
    getStreak: getStreak,
    getErrors: getErrors,
    clearErrors: clearErrors,
    getCustom: getCustom,
    addCustom: addCustom,
    replaceCustom: replaceCustom,
    removeCustom: removeCustom,
    getCorrections: getCorrections,
    getCorrection: getCorrection,
    setCorrection: setCorrection,
    correctionCount: correctionCount,
    getAchievements: getAchievements,
    unlock: unlock,
    exportData: exportData,
    importData: importData,
    reset: reset
  };
})();
