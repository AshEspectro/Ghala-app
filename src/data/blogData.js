// src/data/blogData.js
export const blogPosts = [
  {
    id: "1",
    slug: "bienfaits-farines-locales",
    title: "Bienfaits des farines locales",
    img: "upload/blog/1.jpg",
    excerpt:
      "Le manioc et le maïs cultivés localement apportent fibres, énergie et résilience aux communautés locales.",
    content:
`Les farines locales (manioc, maïs, patate douce) ont plusieurs avantages :

- Nutrition locale : riches en glucides complexes et fibres.
- Soutien aux producteurs : consommation locale = revenus pour les familles.
- Conseils pratiques : privilégier farines complètes, varier les sources et associer protéines (haricots, poisson).

Conservation : garder à l'abri de l'humidité. Préparation : voir recettes recommandées dans la section recette.`,
    date: "2025-08-10",
    comments: 3,
    type: "Article",
    tags: ["farine", "local", "nutrition"],
    author: "Equipe GALA",
  },
  {
    id: "2",
    slug: "preparer-bouillies-nutritives",
    title: "Préparer des bouillies nutritives",
    img: "upload/blog/2.jpg",
    excerpt:
      "Recettes simples et adaptées aux enfants : bouillie de manioc enrichie au lait ou aux amandes.",
    content:
`Bouillie de manioc enrichie — recette simple :

- 100g farine de manioc
- 400ml d'eau
- 50ml de lait (ou bouillon végétal)
- Option : ajouter purée de légumes pour plus de micronutriments.

Astuce : cuire à feu doux en remuant pour éviter les grumeaux, ajouter protéines (oeuf, poisson émietté) pour l'enfant en croissance.`,
    date: "2025-07-25",
    comments: 5,
    type: "Vidéo",
    tags: ["bouillie", "enfants", "recette"],
    author: "Nutrition GALA",
  },
  {
    id: "3",
    slug: "production-bio-basique",
    title: "Production bio : principes de base",
    img: "upload/blog/3.jpg",
    excerpt:
      "Pratiques agricoles simples pour améliorer la santé des sols et réduire l'usage de pesticides chimiques.",
    content:
`Principes essentiels de la production bio :

1. Rotation des cultures
2. Utilisation d'engrais organiques (compost)
3. Protection biologique des cultures

Ces pratiques renforcent la résilience agricole et la qualité nutritive des récoltes.`,
    date: "2025-06-18",
    comments: 1,
    type: "Article",
    tags: ["bio", "agriculture", "sol"],
    author: "Equipe GALA",
  },
  {
    id: "4",
    slug: "bienfaits-farines-locales",
    title: "Bienfaits des farines locales",
    img: "upload/blog/1.jpg",
    excerpt:
      "Le manioc et le maïs cultivés localement apportent fibres, énergie et résilience aux communautés locales.",
    content:
`Les farines locales (manioc, maïs, patate douce) ont plusieurs avantages :

- Nutrition locale : riches en glucides complexes et fibres.
- Soutien aux producteurs : consommation locale = revenus pour les familles.
- Conseils pratiques : privilégier farines complètes, varier les sources et associer protéines (haricots, poisson).

Conservation : garder à l'abri de l'humidité. Préparation : voir recettes recommandées dans la section recette.`,
    date: "2025-08-10",
    comments: 3,
    type: "Article",
    tags: ["farine", "local", "nutrition"],
    author: "Equipe GALA",
  },
  {
    id: "5",
    slug: "preparer-bouillies-nutritives",
    title: "Préparer des bouillies nutritives",
    img: "upload/blog/2.jpg",
    excerpt:
      "Recettes simples et adaptées aux enfants : bouillie de manioc enrichie au lait ou aux amandes.",
    content:
`Bouillie de manioc enrichie — recette simple :

- 100g farine de manioc
- 400ml d'eau
- 50ml de lait (ou bouillon végétal)
- Option : ajouter purée de légumes pour plus de micronutriments.

Astuce : cuire à feu doux en remuant pour éviter les grumeaux, ajouter protéines (oeuf, poisson émietté) pour l'enfant en croissance.`,
    date: "2025-07-25",
    comments: 5,
    type: "Vidéo",
    tags: ["bouillie", "enfants", "recette"],
    author: "Nutrition GALA",
  },
  {
    id: "6",
    slug: "production-bio-basique",
    title: "Production bio : principes de base",
    img: "upload/blog/3.jpg",
    excerpt:
      "Pratiques agricoles simples pour améliorer la santé des sols et réduire l'usage de pesticides chimiques.",
    content:
`Principes essentiels de la production bio :

1. Rotation des cultures
2. Utilisation d'engrais organiques (compost)
3. Protection biologique des cultures

Ces pratiques renforcent la résilience agricole et la qualité nutritive des récoltes.`,
    date: "2025-06-18",
    comments: 1,
    type: "Article",
    tags: ["bio", "agriculture", "sol"],
    author: "Equipe GALA",
  },
];

export function getAllPosts() {
  return [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostById(id) {
  return blogPosts.find((p) => p.id === String(id)) || null;
}

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug) || null;
}
