const express = require('express');
const { listArticles, findArticle } = require('../lib/articles');

const router = express.Router();

// GET /api/articles — liste publiés avec pagination et filtre catégorie
router.get('/', async (req, res) => {
  const { page, limit, category } = req.query;
  res.json(await listArticles({ page, limit, category }));
});

// GET /api/articles/:slug — article SEO complet + articles liés
router.get('/:slug', async (req, res) => {
  const data = await findArticle(req.params.slug);
  if (!data) return res.status(404).json({ message: 'Article introuvable' });
  res.json(data);
});

module.exports = router;
