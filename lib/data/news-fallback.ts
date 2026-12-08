import type { PublishedNews } from '@/lib/data/public'

export const fallbackNews: PublishedNews[] = [
  {
    id: 'prochain-match-escae',
    category: 'Prochain match',
    title: 'Prochain match contre l’ESCAE : une équipe redoutable',
    excerpt: 'Les Lions retrouvent le parquet le samedi 16 janvier 2027 à 18h au Gymnase du Sud.',
    body: [
      'Prochain match contre l’**ESCAE** : une équipe redoutable.',
      '**Rendez-vous le samedi 16 janvier 2027 à 18h au Gymnase du Sud.**',
      '**THE LIONS OF ESI - WE PLAY TO WIN.**',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
  {
    id: '4-images-1-mot',
    category: 'Jeu',
    title: '4 images et 1 mot',
    excerpt: 'La vierge n’a toujours pas inscrit de points lors de cette compétition.',
    body: [
      'La vierge n’a toujours pas inscrit de points lors de cette compétition.',
      '**Trouveras-tu le mot ?**',
    ].join('\n\n'),
    cover_url: '/images/actus/4-images-1-mot.webp',
    published_at: null,
  },
  {
    id: 'premiere-defaite-esmg',
    category: 'Match',
    title: 'Première défaite des Lions 🦁 face à l’ESMG (47-36)',
    excerpt: 'Un match bien parti pour l’ESI, qui a péché dans les derniers instants. Les Lions vont redoubler d’efforts pour renouer avec la victoire.',
    body: [
      'Première défaite des Lions 🦁 contre l’ESMG : **47-36**.',
      'Un match qui avait pourtant bien commencé pour l’ESI Basket, mais qui a péché dans les derniers instants, avec un manque de lucidité de toute l’équipe. Notre adresse a été calamiteuse : **1 sur 16 derrière l’arc**.',
      'Merci à l’**ESI WÔYÔ**, qui nous soutient.',
      'On va s’entraîner encore plus et tout donner pour renouer avec le goût de la victoire.',
      '**THE LIONS OF ESI - WE PLAY TO WIN.**',
    ].join('\n\n'),
    cover_url: '/images/actus/esi-esmg-equipe.webp',
    published_at: null,
  },
]

export function withNewsFallback(news: PublishedNews[]) {
  return news.length ? news : fallbackNews
}
