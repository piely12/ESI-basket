import type { PublishedNews } from '@/lib/data/public'

export const fallbackNews: PublishedNews[] = [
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
  {
    id: 'esi-esmg-duel-des-surcotes',
    category: 'Prochain match',
    title: 'ESI - ESMG : le duel des surcotés',
    excerpt: 'DOKUYO contre KOUAO : deux joueurs désignés par les sondages comme les plus surcotés de la compétition. Rendez-vous à 20h au Gymnase du Sud.',
    body: [
      'Le Gymnase du Sud s’apprête à accueillir un duel particulier…',
      '**DOKUYO contre KOUAO.** Deux joueurs pointés du doigt par les sondages comme les plus surcotés de la compétition.',
      '**RENDEZ-VOUS À 20H pour ce match !**',
      '**THE LIONS OF ESI - WE PLAY TO WIN.**',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
  {
    id: 'victoire-e-projet-revanche',
    category: 'Match',
    title: 'L’ESI s’impose 57-34 face à l’E. Projet : la revanche est là',
    excerpt: 'Battus 43-42 la saison dernière, les Lions de l’ESI ont répondu sur le terrain : 57 à 34 face à l’E. Projet, grâce à un collectif solide.',
    body: [
      'Après la défaite d’un point concédée l’an passé face à l’E. Projet (**43-42**), les Lions de l’ESI avaient à cœur de montrer un meilleur visage à leurs supporters. Ce match était l’occasion de tourner la page.',
      'Dès l’entame, les joueurs ont affiché une vraie concentration. Disciplinés tout au long de la rencontre, ils ont appliqué leur plan de jeu avec sérieux et pris l’avantage dès la première période : **33-16** à la mi-temps. Au coup de sifflet final, le tableau d’affichage indique **57 à 34** pour l’ESI : une victoire nette, construite au collectif.',
      'Parmi les temps forts, la performance de **KOUAO Chris-Ivann**, élu MVP du match, et le double-double de **KONAN Loukou** (10 points et 13 rebonds).',
      'Les supporters ont eux aussi joué leur rôle. L’ESI wôyô a soutenu l’équipe du début à la fin, et cet élan a porté les Lions jusqu’au bout.',
      'Cette victoire a le goût de la revanche, mais le groupe garde la tête froide. L’équipe reste concentrée sur le prochain rendez-vous : **ESI - ESMG, le samedi 5 décembre 2026 à 20h.**',
      '**THE LIONS OF ESI - WE PLAY TO WIN.**',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
  {
    id: 'mvp-kouao-chris-ivann',
    category: 'MVP',
    title: 'MVP du match : KOUAO Chris-Ivann, le golden boy',
    excerpt: '14 points, 6 tirs réussis sur 11, 5 passes décisives et 3 interceptions face à l’E. Projet.',
    body: [
      '**LE GOLDEN BOY !**',
      'Son match a commencé dans les chapeaux de roues : un tir à 3 points derrière l’arc dès l’entame. Avec une bonne adresse, **6 tirs réussis sur 11**, KOUAO Chris-Ivann a su motiver les troupes tout au long de la rencontre. Il termine avec **14 points, 5 passes décisives et 3 interceptions**, une performance qui lui vaut le titre de MVP du match face à l’E. Projet.',
      'Saluons aussi la performance de **KONAN Loukou**, alias L’kson.jr, qui termine le match avec un double-double : **10 points et 13 rebonds**.',
      'Une victoire 57-34 portée par des leaders sur le terrain et par un vrai esprit collectif.',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
]

export function withNewsFallback(news: PublishedNews[]) {
  return news.length ? news : fallbackNews
}
