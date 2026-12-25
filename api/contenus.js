// Sert au jeu PSP ses villes et ses missions, rangées dans un dépôt GitHub PRIVÉ. Rien sur la page du site.
// La clé (jeton GitHub limité à ce dépôt, lecture seule) est dans la variable d'environnement Vercel VILLE_CLE : ni dans le jeu, ni dans un dépôt.
// Le jeu demande /contenus/FICHIER ; on lui répond par une redirection vers une adresse GitHub valable quelques minutes.
const DEPOT = 'David-kini/makila-villes';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const f = String((req.query && req.query.f) || '');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end();
  if (!/^[a-z0-9_][A-Za-z0-9_.-]{0,126}$/.test(f) || f.includes('..')) return res.status(404).end();
  const cle = process.env.VILLE_CLE;
  if (!cle) return res.status(503).end();
  try {
    const r = await fetch(`https://api.github.com/repos/${DEPOT}/contents/en_ligne/${f}`, { headers: { Authorization: 'Bearer ' + cle, Accept: 'application/vnd.github+json', 'User-Agent': 'makila-web' } });
    if (!r.ok) return res.status(r.status === 404 ? 404 : 502).end();
    const url = (await r.json()).download_url;
    if (typeof url !== 'string' || !url.startsWith('https://raw.githubusercontent.com/')) return res.status(502).end();
    res.setHeader('Location', url);
    return res.status(302).end();
  } catch (e) {
    return res.status(502).end();
  }
};
