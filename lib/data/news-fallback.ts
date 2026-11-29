import type { PublishedNews } from '@/lib/data/public'

export const fallbackNews: PublishedNews[] = [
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
      'Cette victoire a le goût de la revanche, mais le groupe garde la tête froide. L’équipe reste concentrée sur le prochain rendez-vous : **ESI – ESMG, le samedi 5 décembre 2026 à 20h.**',
      '**THE LIONS OF ESI – WE PLAY TO WIN.**',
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
  {
    id: 'home-news-next',
    category: 'Prochain match',
    title: 'ESI – ESMG, samedi 5 décembre',
    excerpt: 'Coup d’envoi à 20h. Venez soutenir les Lions !',
    body: '',
    cover_url: null,
    published_at: null,
  },
  {
    id: 'premiere-victoire-saison',
    category: 'Match',
    title: 'Première victoire de la saison face à l’ESTP !',
    excerpt: 'Menés 14-3 en début de match, les Lions ont su réagir et décrocher leur première victoire de la saison 48–32.',
    body: [
      'Les Lions de l’ESI lancent leur saison de la meilleure des manières avec une première victoire face à l’ESTP !',
      'Un succès obtenu au terme d’un match disputé, marqué par une entame particulièrement difficile. Menés **14-3** dès les premières minutes, nos joueurs ont su faire preuve de caractère, retrouver leurs repères et afficher de meilleures intentions pour inverser progressivement la dynamique de la rencontre.',
      'Cette victoire témoigne de la combativité et de la capacité de réaction du groupe. Toutefois, certains aspects restent à améliorer, notamment **l’adresse à trois points**, qui constituera un axe de travail important pour la suite de la saison.',
      '**Un premier succès, mais le travail continue. Prochain objectif : confirmer !**',
      '🦁 **THE LIONS OF ESI – WE PLAY TO WIN.**',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
  {
    id: 'mvp-amon-loic',
    category: 'MVP',
    title: 'MVP du match : AMON Loïc, super sub !',
    excerpt: '14 points et 3 passes décisives face à l’ESTP, sorti du banc.',
    body: [
      '**SUPER SUB !**',
      'Sorti du banc, Amon Loïc a été un véritable déclencheur offensif pour les Lions. Grâce à sa qualité de tir à mi-distance et à sa capacité à apporter de l’énergie en attaque, il a su faire basculer la dynamique du match et contribuer de manière significative à cette première victoire.',
      'Une entrée remarquée et une prestation qui mérite d’être saluée !',
    ].join('\n\n'),
    cover_url: null,
    published_at: null,
  },
]

export function withNewsFallback(news: PublishedNews[]) {
  return news.length ? news : fallbackNews
}
