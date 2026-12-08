/**
 * Notifications envoyées à tous les appareils abonnés (visiteurs et joueurs).
 *
 * Marche à suivre : l'actualité est d'abord publiée et vérifiée sur le site.
 * Sur le feu vert « ESI BASKET », on ajoute ici une entrée puis on met en ligne.
 * La première visite qui suit la mise en ligne déclenche l'envoi, une seule
 * fois (table push_announcements). Une entrée de plus de 3 jours n'est jamais
 * envoyée : on peut laisser les anciennes entrées ici sans risque.
 */
export type Announcement = {
  /** Unique et définitif, ex. « actu-victoire-e-projet ». Jamais réutilisé. */
  id: string
  /** Jour d'ajout (AAAA-MM-JJ). */
  date: string
  title: string
  body: string
  /** Page ouverte au clic, ex. « /actualites/victoire-e-projet-revanche ». */
  url: string
  /** Optionnel : pas d'envoi avant cette heure (ISO, ex. « 2026-12-05T18:00:00Z »). */
  notBefore?: string
  /**
   * Optionnel : seulement les joueurs convoqués à ce match (« called-up »),
   * ou tout le monde sauf eux (« others »). Sans audience : tous les abonnés.
   */
  audience?: { matchId: string; only: 'called-up' | 'others' }
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'actu-j2-victoire-e-projet',
    date: '2026-11-29',
    title: 'Victoire des Lions 57-34',
    body: 'L’ESI s’impose face à l’E. Projet. MVP : KOUAO Chris-Ivann. Prochain match : ESI - ESMG, samedi 5 décembre.',
    url: '/actualites/victoire-e-projet-revanche',
  },
  {
    id: 'actu-j3-duel-des-surcotes',
    date: '2026-12-04',
    title: 'LE DUEL DES SURCOTÉS.',
    body: 'DOKUYO contre KOUAO. Rendez-vous demain à 20h au Gymnase du Sud.',
    url: '/actualites/esi-esmg-duel-des-surcotes',
    notBefore: '2026-12-04T21:00:00Z',
  },
  {
    id: 'convocation-j3-esi-esmg',
    date: '2026-12-04',
    title: 'Tu es convoqué pour le match ESI vs ESMG !',
    body: 'Samedi 5 décembre · 20h · Gymnase du Sud. Touche pour voir la composition.',
    url: '/matchs/aa5e398f-956d-4394-9ff6-39fcd33b95fe#composition',
    notBefore: '2026-12-04T21:10:00Z',
    audience: { matchId: 'aa5e398f-956d-4394-9ff6-39fcd33b95fe', only: 'called-up' },
  },
  {
    id: 'composition-j3-esi-esmg',
    date: '2026-12-04',
    title: 'ESI VS ESMG : LA COMPOSITION DES LIONS EST DISPONIBLE !',
    body: 'Découvrez les joueurs qui défendront les couleurs de l’ESI face à l’ESMG. COME ON, LIONS! 🦁🏀',
    url: '/matchs/aa5e398f-956d-4394-9ff6-39fcd33b95fe#composition',
    notBefore: '2026-12-04T21:10:00Z',
    audience: { matchId: 'aa5e398f-956d-4394-9ff6-39fcd33b95fe', only: 'others' },
  },
  {
    id: 'actu-j3-premiere-defaite',
    date: '2026-12-08',
    title: 'Première défaite de l’ESI BASKET',
    body: 'Les Lions s’inclinent 47-36 face à l’ESMG. Touche pour lire l’article.',
    url: '/actualites/premiere-defaite-esmg',
  },
  {
    id: 'actu-jeu-4-images-1-mot',
    date: '2026-12-08',
    title: '4 images et 1 mot 🧩',
    body: 'Trouveras-tu le mot ? Touche pour jouer.',
    url: '/actualites/4-images-1-mot',
  },
]
