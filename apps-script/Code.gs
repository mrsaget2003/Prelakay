/**
 * Marketing-Email-v2 — Prelakay : inscription à la lettre d'information et e-mail de bienvenue.
 *
 * Même processus que la v1 (liste du lancement, compte à rebours de déc. 2026) : seule la source
 * change (le formulaire du pied de page de www.prelakay.com, via le relais /api/newsletter) et le
 * message de bienvenue parle d'un produit ouvert (22 déc. 2026). Mode d'emploi : docs/NEWSLETTER.md.
 *
 * PROPRIÉTÉS DU SCRIPT (Paramètres du projet > Propriétés du script) :
 *   SHEET_ID        : identifiant de la feuille Google (ou son URL complète, les deux marchent).
 *                     SPREADSHEET_ID est aussi accepté.
 *   WAITLIST_SECRET : secret aléatoire partagé avec le relais serveur /api/newsletter
 *                     (variable APPS_SCRIPT_SECRET du site).
 *   SENDER_EMAIL    : (optionnel) adresse de réponse (reply-to). MailApp envoie depuis le
 *                     compte Google qui exécute le script.
 *   WEBAPP_URL      : (optionnel) URL /exec du déploiement, utilisée pour le lien de
 *                     désinscription si ScriptApp ne la retrouve pas.
 *
 * MISE EN SERVICE (dans cet ordre) :
 *   1. Collez ce code, enregistrez, puis exécutez testerConfiguration() et autorisez les accès.
 *   2. Exécutez configurerAccesFeuille() une fois (accès Drive restreints aux éditeurs autorisés).
 *   3. Exécutez creerTriggers() une fois (envoi automatique et reprise après quota).
 *   4. Déployer > Gérer les déploiements > Modifier > Nouvelle version (obligatoire après
 *      chaque changement de code ou de permissions). Exécuter en tant que : Moi ;
 *      Qui a accès : Tout le monde.
 *   5. Copiez l'URL /exec dans APPS_SCRIPT_URL côté serveur du site.
 *
 * FONCTIONNEMENT :
 *   - doPost : valide, dédoublonne, écrit la ligne, puis envoie tout de suite l'e-mail de
 *     bienvenue. Si l'envoi échoue ou si le quota est atteint, la ligne reste « en_attente ».
 *   - envoyerBienvenue (déclencheur toutes les 10 min) : envoie les messages en attente.
 *     Quand le quota quotidien (~100 sur un compte Gmail gratuit) est épuisé, il s'arrête
 *     et reprend tout seul dès que Google libère du quota (fenêtre glissante de 24 h).
 *   - Le navigateur doit appeler le relais de même origine du site (pas cette URL directement) :
 *     ContentService ne permet pas de définir des en-têtes CORS.
 */

var ABONNES_SHEET_NAME = "Abonnés";
var ABONNES_HEADERS = [
  "email",
  "date_inscription",
  "statut_bienvenue",
  "consentement",
  "desinscrit",
  "token_desinscription",
];
// Statuts : en_attente | en_cours | envoye | echec | annule
var QUOTA_SECURITE = 0; // e-mails gardés en réserve (0 = on va jusqu'au bout du quota)
var LIMITE_PAR_EXECUTION = 50;
var EN_COURS_PERIME_MS = 10 * 60 * 1000;
var EDITEURS_AUTORISES = ["prelakay.ht@gmail.com", "mrsaget2003@gmail.com"];
var REACTIVATION_AUTORISEE = true; // false = refuser la réinscription après désinscription
var LOGO_URL = "https://tsvziczqvalqfdxizvqs.supabase.co/storage/v1/object/public/_logo/full-logo-lagon-on--TRANSPARENT.png";
var DOMAINES_JETABLES = [
  "mailinator.com", "guerrillamail.com", "guerrillamail.net", "guerrillamail.org",
  "guerrillamail.biz", "guerrillamail.de", "guerrillamailblock.com", "sharklasers.com",
  "grr.la", "spam4.me", "10minutemail.com", "10minutemail.net", "temp-mail.org",
  "temp-mail.io", "tempmail.com", "tempmail.net", "tempmailo.com", "tempail.com",
  "tempr.email", "tempinbox.com", "tmpmail.org", "tmpmail.net", "tmail.ws", "yopmail.com",
  "yopmail.fr", "yopmail.net", "trashmail.com", "trashmail.net", "trashmail.de",
  "throwawaymail.com", "dispostable.com", "getnada.com", "nada.email", "maildrop.cc",
  "mailnesia.com", "fakeinbox.com", "spamgourmet.com", "mytemp.email", "mohmal.com",
  "emailondeck.com", "mintemail.com", "moakt.com", "burnermail.io", "discard.email",
  "discardmail.com", "mailcatch.com", "mail-temp.com", "inboxkitten.com", "minuteinbox.com",
  "anonbox.net", "spambox.us", "mailforspam.com", "jetable.org", "harakirimail.com",
  "byom.de", "emltmp.com", "trbvm.com",
];

/** Reçoit { email, consentement, secret } en JSON et ajoute (ou réactive) un abonné unique. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var lockAcquired = false;
  var sheet = null;
  var ligneAEnvoyer = 0;
  var statutRetour = "inscrit";

  try {
    var body = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var payload;
    try {
      payload = JSON.parse(body);
    } catch (parseError) {
      return jsonOutput_({ ok: false, status: "erreur", error: "json_invalide" });
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return jsonOutput_({ ok: false, status: "erreur", error: "json_invalide" });
    }

    var properties = PropertiesService.getScriptProperties();
    var expectedSecret = properties.getProperty("WAITLIST_SECRET");
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonOutput_({ ok: false, status: "erreur", error: "secret_invalide" });
    }

    // Compteur de vues du blog (23 déc. 2026) : même secret, autre action, aucune adresse e-mail.
    if (payload.action === "vues") {
      return gererVues_(payload);
    }

    var email = String(payload.email || "").trim().toLowerCase();
    var emailValide = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    // `consent` est accepté pour compatibilité avec le relais existant du site.
    var consentement = payload.consentement === true || payload.consent === true;

    if (!emailValide || cleEmail_(email).split("@")[0] === "") {
      return jsonOutput_({ ok: false, status: "erreur", error: "email_invalide" });
    }
    if (domaineJetable_(email)) {
      return jsonOutput_({ ok: false, status: "erreur", error: "email_jetable" });
    }
    if (!consentement) {
      return jsonOutput_({ ok: false, status: "erreur", error: "consentement_requis" });
    }

    var spreadsheetId = getSpreadsheetId_();

    lock.waitLock(10000);
    lockAcquired = true;

    sheet = getAbonnesSheet_(spreadsheetId);
    var cle = cleEmail_(email);
    var lastRow = sheet.getLastRow();
    var knownTokens = [];
    var indexExistant = -1;
    var data = [];

    if (lastRow > 1) {
      data = sheet.getRange(2, 1, lastRow - 1, ABONNES_HEADERS.length).getDisplayValues();
      knownTokens = data.map(function (row) { return String(row[5]); });
      for (var i = 0; i < data.length; i += 1) {
        if (cleEmail_(String(data[i][0]).trim().toLowerCase()) === cle) {
          indexExistant = i;
          break;
        }
      }
    }

    if (indexExistant !== -1) {
      if (!estVrai_(data[indexExistant][4])) {
        return jsonOutput_({ ok: true, status: "deja_inscrit" });
      }
      if (!REACTIVATION_AUTORISEE) {
        return jsonOutput_({ ok: false, status: "erreur", error: "desinscrit" });
      }
      // Réinscription volontaire après désinscription : nouveau consentement, nouveau jeton.
      ligneAEnvoyer = indexExistant + 2;
      sheet.getRange(ligneAEnvoyer, 2, 1, 5).setValues([[
        new Date().toISOString(),
        "en_attente",
        true,
        false,
        nouveauTokenUnique_(knownTokens),
      ]]);
      SpreadsheetApp.flush();
      statutRetour = "reinscrit";
    } else {
      var token = nouveauTokenUnique_(knownTokens);
      var newRowIndex = sheet.getLastRow() + 1;
      sheet.getRange(newRowIndex, 1, 1, ABONNES_HEADERS.length).setValues([[
        email,
        new Date().toISOString(),
        "en_attente",
        true,
        false,
        token,
      ]]);
      SpreadsheetApp.flush();

      var insertedValues = sheet.getRange(newRowIndex, 1, 1, ABONNES_HEADERS.length).getDisplayValues()[0];
      if (
        String(insertedValues[0]).trim().toLowerCase() !== email ||
        insertedValues[2] !== "en_attente" ||
        insertedValues[5] !== token
      ) {
        throw new Error("La nouvelle inscription n'a pas pu être confirmée dans la feuille.");
      }
      ligneAEnvoyer = newRowIndex;
    }

    lock.releaseLock();
    lockAcquired = false;

    // Envoi immédiat. En cas d'échec ou de quota, la ligne reste en_attente pour le déclencheur.
    try {
      envoyerBienvenueLigne_(sheet, ligneAEnvoyer);
    } catch (sendError) {
      console.error("Inscription enregistrée, envoi immédiat impossible (le déclencheur réessaiera).", sendError);
    }
    return jsonOutput_({ ok: true, status: statutRetour });
  } catch (error) {
    console.error("Échec de l'inscription à la liste Prelakay", error);
    return jsonOutput_({ ok: false, status: "erreur", error: "erreur_serveur" });
  } finally {
    if (lockAcquired && lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

/**
 * Vues des articles du blog, feuille « Vues » (colonnes : slug, vues), créée au premier appel.
 * { action: "vues", hit: "<slug>" } ajoute une vue à l’article puis renvoie tous les compteurs ;
 * sans « hit », renvoie seulement les compteurs. Réponse : { ok: true, vues: { "<slug>": 12, … } }.
 */
function gererVues_(payload) {
  var lock = LockService.getScriptLock();
  var verrou = false;
  try {
    var hit = String(payload.hit || "");
    if (hit && !/^[a-z0-9-]{1,80}$/.test(hit)) {
      return jsonOutput_({ ok: false, error: "slug_invalide" });
    }
    var classeur = SpreadsheetApp.openById(getSpreadsheetId_());
    var feuille = classeur.getSheetByName("Vues");
    if (!feuille) {
      feuille = classeur.insertSheet("Vues");
      feuille.getRange(1, 1, 1, 2).setValues([["slug", "vues"]]);
      feuille.setFrozenRows(1);
    }
    if (hit) {
      lock.waitLock(10000);
      verrou = true;
    }
    var dernier = feuille.getLastRow();
    var lignes = dernier > 1 ? feuille.getRange(2, 1, dernier - 1, 2).getValues() : [];
    var vues = {};
    var ligneHit = -1;
    for (var i = 0; i < lignes.length; i += 1) {
      var slug = String(lignes[i][0]);
      vues[slug] = Number(lignes[i][1]) || 0;
      if (slug === hit) ligneHit = i + 2;
    }
    if (hit) {
      vues[hit] = (vues[hit] || 0) + 1;
      if (ligneHit === -1) {
        feuille.appendRow([hit, vues[hit]]);
      } else {
        feuille.getRange(ligneHit, 2).setValue(vues[hit]);
      }
      SpreadsheetApp.flush();
    }
    return jsonOutput_({ ok: true, vues: vues });
  } catch (error) {
    console.error("Compteur de vues indisponible", error);
    return jsonOutput_({ ok: false, error: "erreur_serveur" });
  } finally {
    if (verrou && lock.hasLock()) lock.releaseLock();
  }
}

/** Déclencheur : envoie les messages « en_attente » et s'arrête quand le quota est épuisé. */
function envoyerBienvenue() {
  var sheet;
  try {
    sheet = getAbonnesSheet_(getSpreadsheetId_());
  } catch (error) {
    console.error("Impossible d'ouvrir la feuille Abonnés", error);
    return;
  }

  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return;
  }

  if (MailApp.getRemainingDailyQuota() <= QUOTA_SECURITE) {
    console.log("Quota quotidien épuisé : envoi en pause, reprise automatique à la libération du quota.");
    return;
  }

  var rows = sheet.getRange(2, 1, lastRow - 1, ABONNES_HEADERS.length).getValues();
  var traites = 0;

  for (var index = 0; index < rows.length; index += 1) {
    var statut = rows[index][2];
    var sheetRow = index + 2;

    // Récupère les lignes restées bloquées (script interrompu en plein envoi).
    if (statut === "en_cours") {
      var age = Date.now() - tempsMs_(rows[index][1]);
      if (isNaN(age) || age > EN_COURS_PERIME_MS) {
        sheet.getRange(sheetRow, 3).setValue("en_attente");
        statut = "en_attente";
      }
    }
    if (statut !== "en_attente") {
      continue;
    }
    if (traites >= LIMITE_PAR_EXECUTION) {
      break;
    }

    var resultat;
    try {
      resultat = envoyerBienvenueLigne_(sheet, sheetRow);
    } catch (error) {
      console.error("Erreur à la ligne " + sheetRow, error);
      continue;
    }
    if (resultat === "quota") {
      console.log("Quota épuisé : envoi en pause.");
      return;
    }
    if (resultat !== "ignore") {
      traites += 1;
    }
  }
}

/**
 * Envoie le message de bienvenue d'une ligne. Retourne "envoye", "echec", "quota" ou "ignore".
 * La ligne est réservée (« en_cours ») sous verrou pour éviter un double envoi.
 */
function envoyerBienvenueLigne_(sheet, sheetRow) {
  var properties = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  var values;

  lock.waitLock(10000);
  try {
    values = sheet.getRange(sheetRow, 1, 1, ABONNES_HEADERS.length).getValues()[0];
    if (values[2] !== "en_attente") {
      return "ignore";
    }
    // Ne jamais envoyer si la personne a retiré son consentement entre-temps.
    if (estVrai_(values[4]) || !estVrai_(values[3])) {
      sheet.getRange(sheetRow, 3).setValue("annule");
      return "ignore";
    }
    if (MailApp.getRemainingDailyQuota() <= QUOTA_SECURITE) {
      return "quota";
    }
    sheet.getRange(sheetRow, 3).setValue("en_cours");
  } finally {
    lock.releaseLock();
  }

  var statut = "envoye";
  var resultat = "envoye";
  try {
    var webAppUrl = urlApplication_(properties);
    if (!webAppUrl) {
      throw new Error("URL de l'application Web introuvable : déployez le script ou définissez WEBAPP_URL.");
    }
    var unsubscribeUrl = webAppUrl + (webAppUrl.indexOf("?") === -1 ? "?" : "&") +
      "token=" + encodeURIComponent(String(values[5]));
    var emailContent = genererEmailBienvenue(unsubscribeUrl);

    var message = {
      to: String(values[0]),
      subject: emailContent.subject,
      body: emailContent.textBody,
      htmlBody: emailContent.htmlBody,
      name: "Prelakay",
    };
    var senderEmail = properties.getProperty("SENDER_EMAIL");
    if (senderEmail) {
      message.replyTo = senderEmail;
    }
    MailApp.sendEmail(message);
  } catch (sendError) {
    var detail = String(sendError && sendError.message ? sendError.message : sendError);
    if (/quota|too many times|limit exceeded|service invoked/i.test(detail)) {
      statut = "en_attente"; // on réessaiera quand le quota sera libéré
      resultat = "quota";
    } else {
      statut = "echec";
      resultat = "echec";
    }
    console.error("Envoi non abouti à la ligne " + sheetRow + " : " + detail);
  }

  sheet.getRange(sheetRow, 3).setValue(statut);
  return resultat;
}

/** Désinscrit le contact dont le lien contient ?token=... et affiche une confirmation. */
function doGet(e) {
  var token = e && e.parameter && e.parameter.token ? String(e.parameter.token) : "";
  if (!token) {
    return unsubscribePage_(false);
  }

  var lock = LockService.getScriptLock();
  var lockAcquired = false;
  try {
    var spreadsheetId = getSpreadsheetId_();

    lock.waitLock(10000);
    lockAcquired = true;
    var sheet = getAbonnesSheet_(spreadsheetId);
    var lastRow = sheet.getLastRow();

    if (lastRow > 1) {
      var tokens = sheet.getRange(2, 6, lastRow - 1, 1).getDisplayValues();
      for (var index = 0; index < tokens.length; index += 1) {
        if (String(tokens[index][0]) === token) {
          sheet.getRange(index + 2, 5).setValue(true);
          return unsubscribePage_(true);
        }
      }
    }

    return unsubscribePage_(false);
  } catch (error) {
    console.error("Échec du traitement de la désinscription", error);
    return unsubscribePage_(false);
  } finally {
    if (lockAcquired && lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

/** À exécuter une fois : installe le déclencheur (toutes les 10 minutes). */
function creerTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === "envoyerBienvenue") {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger("envoyerBienvenue")
    .timeBased()
    .everyMinutes(10)
    .create();
}

/**
 * À exécuter manuellement : seuls les éditeurs autorisés ont accès à la feuille.
 * Fonctionne avec un compte Google gratuit (sans Workspace).
 * Le propriétaire garde toujours tous les droits et ne peut pas être retiré.
 */
function configurerAccesFeuille() {
  var file = DriveApp.getFileById(getSpreadsheetId_());
  var owner = file.getOwner();
  var ownerEmail = owner ? owner.getEmail().toLowerCase() : "";
  if (EDITEURS_AUTORISES.indexOf(ownerEmail) === -1) {
    throw new Error(
      "Le propriétaire de la feuille doit être prelakay.ht@gmail.com ou mrsaget2003@gmail.com."
    );
  }

  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  file.setShareableByEditors(false);

  EDITEURS_AUTORISES.forEach(function (email) {
    if (email !== ownerEmail) {
      file.addEditor(email);
    }
  });

  file.getEditors().forEach(function (editor) {
    if (EDITEURS_AUTORISES.indexOf(editor.getEmail().toLowerCase()) === -1) {
      file.removeEditor(editor);
    }
  });
  file.getViewers().forEach(function (viewer) {
    file.removeViewer(viewer);
  });

  var restants = file.getEditors().filter(function (editor) {
    return EDITEURS_AUTORISES.indexOf(editor.getEmail().toLowerCase()) === -1;
  });
  if (restants.length > 0 || file.getViewers().length > 0) {
    throw new Error(
      "Certains accès ne peuvent pas être retirés. Vérifiez les accès hérités du dossier Google Drive."
    );
  }
  console.log("Accès configurés : propriétaire et éditeurs autorisés uniquement, partage par les éditeurs désactivé.");
}

/** À exécuter manuellement : supprime les doublons déjà présents (garde la plus ancienne ligne). */
function nettoyerDoublons() {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sheet = getAbonnesSheet_(getSpreadsheetId_());
    var lastRow = sheet.getLastRow();
    if (lastRow < 3) {
      console.log("Rien à nettoyer.");
      return;
    }

    var rows = sheet.getRange(2, 1, lastRow - 1, ABONNES_HEADERS.length).getValues();
    var groupes = {};
    rows.forEach(function (row, index) {
      var cle = cleEmail_(String(row[0]).trim().toLowerCase());
      if (!groupes[cle]) {
        groupes[cle] = [];
      }
      groupes[cle].push(index);
    });

    var aSupprimer = [];
    Object.keys(groupes).forEach(function (cle) {
      var indexes = groupes[cle];
      if (indexes.length < 2) {
        return;
      }
      var gardee = indexes[0] + 2;
      // Une désinscription ou un envoi déjà fait sur un doublon est conservé sur la ligne gardée.
      var desinscrit = indexes.some(function (i) { return estVrai_(rows[i][4]); });
      var envoye = indexes.some(function (i) { return rows[i][2] === "envoye"; });
      if (desinscrit) {
        sheet.getRange(gardee, 5).setValue(true);
      }
      if (envoye) {
        sheet.getRange(gardee, 3).setValue("envoye");
      }
      indexes.slice(1).forEach(function (i) { aSupprimer.push(i + 2); });
    });

    aSupprimer.sort(function (a, b) { return b - a; }).forEach(function (rowNumber) {
      sheet.deleteRow(rowNumber);
    });
    console.log(aSupprimer.length + " doublon(s) supprimé(s).");
  } finally {
    lock.releaseLock();
  }
}

/** À exécuter manuellement pour diagnostiquer la configuration (résultat dans Exécutions). */
function testerConfiguration() {
  var properties = PropertiesService.getScriptProperties();
  console.log("SHEET_ID présent : " + !!(properties.getProperty("SHEET_ID") || properties.getProperty("SPREADSHEET_ID")));
  console.log("WAITLIST_SECRET présent : " + !!properties.getProperty("WAITLIST_SECRET"));
  console.log("SENDER_EMAIL présent : " + !!properties.getProperty("SENDER_EMAIL"));
  console.log("URL de l'application : " + (urlApplication_(properties) || "introuvable (définissez WEBAPP_URL)"));
  console.log("Quota e-mail restant aujourd'hui : " + MailApp.getRemainingDailyQuota());

  var id = getSpreadsheetId_();
  var sheet = getAbonnesSheet_(id);
  console.log("Feuille OK : « " + sheet.getParent().getName() + " », onglet « " + sheet.getName() + " », " +
    Math.max(sheet.getLastRow() - 1, 0) + " abonné(s).");
  console.log("Compte qui exécute le script : " + Session.getEffectiveUser().getEmail());
}

function urlApplication_(properties) {
  var manuelle = String(properties.getProperty("WEBAPP_URL") || "").trim();
  if (manuelle) {
    return manuelle;
  }
  try {
    return ScriptApp.getService().getUrl() || "";
  } catch (error) {
    return "";
  }
}

/** Lit SHEET_ID (ou SPREADSHEET_ID) ; accepte aussi une URL complète de la feuille. */
function getSpreadsheetId_() {
  var properties = PropertiesService.getScriptProperties();
  var raw = properties.getProperty("SHEET_ID") || properties.getProperty("SPREADSHEET_ID") || "";
  raw = String(raw).trim().replace(/^["']+|["']+$/g, "");
  var fromUrl = raw.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (fromUrl) {
    raw = fromUrl[1];
  }
  if (!raw) {
    throw new Error("La propriété SHEET_ID est manquante ou vide.");
  }
  return raw;
}

function getAbonnesSheet_(spreadsheetId) {
  var spreadsheet;
  try {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } catch (error) {
    throw new Error(
      "Feuille introuvable ou inaccessible (ID se terminant par « " + String(spreadsheetId).slice(-6) +
      " »). Vérifiez l'ID et que le compte qui exécute le script y a accès. Détail : " + error.message
    );
  }
  var sheet = spreadsheet.getSheetByName(ABONNES_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(ABONNES_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, ABONNES_HEADERS.length).setValues([ABONNES_HEADERS]);
    sheet.setFrozenRows(1);
  } else {
    var headers = sheet.getRange(1, 1, 1, ABONNES_HEADERS.length).getDisplayValues()[0];
    var validHeaders = ABONNES_HEADERS.every(function (header, index) {
      return headers[index] === header;
    });
    if (!validHeaders) {
      throw new Error("Les en-têtes de la feuille Abonnés ne correspondent pas au schéma attendu.");
    }
  }

  return sheet;
}

/** Clé de comparaison anti-doublon : Gmail ignore les points et les +alias. */
function cleEmail_(email) {
  var parts = String(email).split("@");
  if (parts.length !== 2) {
    return String(email);
  }
  var local = parts[0];
  var domain = parts[1];
  if (domain === "gmail.com" || domain === "googlemail.com") {
    local = local.split("+")[0].replace(/\./g, "");
    domain = "gmail.com";
  }
  return local + "@" + domain;
}

function domaineJetable_(email) {
  var domain = String(email).split("@")[1] || "";
  return DOMAINES_JETABLES.some(function (blocked) {
    return domain === blocked || domain.slice(-(blocked.length + 1)) === "." + blocked;
  });
}

function estVrai_(value) {
  return value === true || String(value).toUpperCase() === "TRUE";
}

function tempsMs_(value) {
  return value instanceof Date ? value.getTime() : Date.parse(String(value));
}

function nouveauTokenUnique_(knownTokens) {
  var known = new Set(knownTokens);
  var token;
  do {
    token = Utilities.getUuid();
  } while (known.has(token));
  return token;
}

function jsonOutput_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function unsubscribePage_(success) {
  var title = success ? "Désinscription confirmée" : "Lien de désinscription invalide";
  var message = success
    ? "Votre adresse e-mail a bien été retirée de la liste Prelakay."
    : "Ce lien de désinscription est invalide ou ne correspond à aucun abonnement.";
  var html = '<!doctype html><html lang="fr"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + title + '</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:12vh auto;padding:24px;color:#193c37">' +
    '<main><h1>' + title + '</h1><p>' + message + '</p></main></body></html>';

  return HtmlService.createHtmlOutput(html).setTitle(title);
}

/**
 * Génère le message de bienvenue dans le gabarit commun à tous les e-mails Prelakay.
 * Texte validé par SAGA (22 déc. 2026) : produit ouvert, aucune ville nommée.
 */
function genererEmailBienvenue(unsubscribeUrl) {
  var escapedUnsubscribeUrl = escapeHtmlAttribute_(unsubscribeUrl);
  var htmlBody = construireEmailHtml_({
    preheader: "Nouvelles boutiques, conseils pour bien acheter : l’essentiel de Prelakay, sans spam.",
    title: "C’est noté !",
    contentHtml: [
      "<p style=\"margin:0 0 14px\">Bonjour,</p>",
      "<p style=\"margin:0 0 14px\">Merci de suivre Prelakay. Vous recevrez l’essentiel, et seulement l’essentiel : les nouvelles boutiques près de chez vous, des conseils pour bien acheter et l’arrivée des applications.</p>",
      "<p style=\"margin:0 0 14px\">En attendant, votre produit est peut-être déjà en ligne : vous commandez, votre argent reste protégé jusqu’au retrait, et vous récupérez au comptoir ou vous vous faites livrer.</p>",
      "<p style=\"margin:0\">À bientôt,<br>L’équipe Prelakay</p>",
    ].join(""),
    buttonLabel: "Chercher sur Prelakay",
    buttonUrl: "https://app.prelakay.com",
    footerHtml: "Vous recevez ce message parce que vous vous êtes inscrit sur prelakay.com. Changé d’avis ? <a href=\"" +
      escapedUnsubscribeUrl + "\" style=\"color:#0a4c52;text-decoration:underline\">Se désinscrire</a>.",
  });

  var textBody = [
    "Bonjour,",
    "",
    "Merci de suivre Prelakay. Vous recevrez l’essentiel, et seulement l’essentiel : les nouvelles boutiques près de chez vous, des conseils pour bien acheter et l’arrivée des applications.",
    "",
    "En attendant, votre produit est peut-être déjà en ligne : vous commandez, votre argent reste protégé jusqu’au retrait, et vous récupérez au comptoir ou vous vous faites livrer.",
    "",
    "Chercher sur Prelakay : https://app.prelakay.com",
    "",
    "À bientôt,",
    "L’équipe Prelakay",
    "",
    "Se désinscrire : " + unsubscribeUrl,
    "",
    "Une question ? Écrivez-nous à contactez-nous@prelakay.com.",
  ].join("\n");

  return {
    subject: "Bienvenue chez Prelakay",
    htmlBody: htmlBody,
    textBody: textBody,
  };
}

function construireEmailHtml_(options) {
  var logoHtml = '<img src="' + escapeHtmlAttribute_(LOGO_URL) + '" alt="Prelakay" width="160" ' +
    'style="display:block;width:160px;max-width:100%;height:auto;margin:0 auto;' +
    'font-family:-apple-system,\'Segoe UI\',Helvetica,Arial,sans-serif;font-size:22px;font-weight:700;color:#0e6b74">';
  var buttonUrl = escapeHtmlAttribute_(options.buttonUrl);
  var footerHtml = options.footerHtml || "L’équipe Prelakay reste à votre écoute.";
  var bodyFont = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
  var headingFont = "Georgia,'Times New Roman',serif"; // esprit Fraunces, sans dépendance au chargement de police

  return [
    '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>',
    escapeHtml_(options.title),
    '</title></head>',
    '<body style="margin:0;padding:0;background-color:#f7f8f8;font-family:' + bodyFont + ';color:#141515">',

    // Preheader (invisible, améliore l'aperçu dans la boîte de réception)
    '<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">',
    escapeHtml_(options.preheader || options.title),
    '</div>',

    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f7f8f8" style="width:100%;background-color:#f7f8f8">',
    '<tr><td align="center" style="padding:40px 16px 24px">',

    // Carte unique — pas de dégradé, pas de carte imbriquée
    '<table role="presentation" width="560" cellspacing="0" cellpadding="0" border="0" bgcolor="#fffaf7" ' +
      'style="width:100%;max-width:560px;background-color:#fffaf7;border-radius:20px;corner-shape:squircle;box-shadow:0 4px 12px rgba(11,12,16,.08)">',

    '<tr><td align="center" style="padding:44px 40px 0">', logoHtml, '</td></tr>',

    // Trait Lagon — seule touche d'accent avant le titre
    '<tr><td align="center" style="padding:22px 0 0">',
    '<div style="width:40px;height:2px;background-color:#0e6b74;border-radius:1px"></div>',
    '</td></tr>',

    '<tr><td style="padding:24px 40px 4px">',
    '<h1 style="margin:0 0 14px;font-family:' + headingFont + ';font-weight:600;font-size:26px;line-height:1.3;color:#052a2e">',
    escapeHtml_(options.title),
    '</h1>',
    '<div style="font-size:15px;line-height:1.7;color:#141515">',
    options.contentHtml,
    '</div>',
    '</td></tr>',

    // Bouton — fond plein lagon-500, sans bordure ni ombre ni dégradé
    '<tr><td align="center" style="padding:28px 40px 40px">',
    '<table role="presentation" cellspacing="0" cellpadding="0" border="0">',
    '<tr><td align="center" bgcolor="#0e6b74" style="background-color:#0e6b74;border-radius:10px;corner-shape:squircle">',
    '<a href="', buttonUrl, '" style="display:inline-block;padding:13px 26px;font-family:' + bodyFont + ';font-size:14px;font-weight:600;line-height:1.2;color:#fffaf7;text-decoration:none">',
    escapeHtml_(options.buttonLabel),
    '</a></td></tr></table>',
    '</td></tr>',

    '</table>', // fin de la carte

    '</td></tr>',

    // Pied de page — hors de la carte, fond de page, texte discret
    '<tr><td align="center" style="padding:0 30px 40px">',
    '<p style="margin:0 0 8px;font-family:' + bodyFont + ';font-size:12px;line-height:1.6;color:#575b5c;max-width:420px">',
    footerHtml,
    '</p>',
    '<p style="margin:0;font-family:' + bodyFont + ';font-size:12px;color:#898f90">',
    '<a href="mailto:contactez-nous@prelakay.com" style="color:#0a4c52;text-decoration:underline">contactez-nous@prelakay.com</a> · Prelakay · Haïti',
    '</p>',
    '</td></tr>',

    '</table>',
    '</body></html>',
  ].join("");
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeHtmlAttribute_(value) {
  return escapeHtml_(value);
}
