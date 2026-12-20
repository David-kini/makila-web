// Compteur de téléchargements : GET = lire le total, POST = ajouter 1.
// L'adresse et la clé du compteur sont dans les variables d'environnement Vercel (COMPTEUR_URL, COMPTEUR_CLE), pas dans le dépôt.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.COMPTEUR_URL, cle = process.env.COMPTEUR_CLE;
  if (!url || !cle) return res.status(503).json({ erreur: 'compteur non configuré' });
  const fonction = req.method === 'POST' ? 'makila_compter_telechargement' : 'makila_lire_telechargements';
  try {
    const r = await fetch(url + '/rest/v1/rpc/' + fonction, {
      method: 'POST',
      headers: Object.assign({ apikey: cle, 'Content-Type': 'application/json' }, cle.indexOf('eyJ') === 0 ? { Authorization: 'Bearer ' + cle } : {}),
      body: '{}'
    });
    if (!r.ok) return res.status(502).json({ erreur: 'compteur indisponible', code: r.status, l: cle.length, p: cle.slice(0, 6), u: url });
    const total = Number(await r.json());
    return res.status(200).json({ total });
  } catch (e) {
    return res.status(502).json({ erreur: 'compteur indisponible', detail: String(e && e.message) });
  }
};
