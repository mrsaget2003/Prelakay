// Envoie à IndexNow (Bing et moteurs partenaires) toutes les adresses du plan du site en ligne.
// À lancer après une mise en ligne qui ajoute ou modifie des pages : node scripts/indexnow.mjs
// --essai : affiche les adresses sans rien envoyer.
// La clé est publique par principe : son fichier est dans public/<clé>.txt.
const HOST = "www.prelakay.com";
const KEY = "ee76f75d97a84f8c819ecfd5ef321c65";
const keyLocation = `https://${HOST}/${KEY}.txt`;

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("Plan du site vide ou illisible");
console.log(urlList.join("\n"));

if (!process.argv.includes("--essai")) {
  const key = await fetch(keyLocation);
  if (!key.ok || (await key.text()).trim() !== KEY) throw new Error(`Clé absente en ligne : ${keyLocation}. Mettez le site en ligne d'abord.`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
  });
  console.log(`IndexNow : ${res.status} ${res.statusText} (${urlList.length} adresses)`);
  if (!res.ok) process.exit(1);
}
