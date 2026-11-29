# Règles des notifications — The Lions of ESI

Ce document décrit comment une actualité ou des statistiques deviennent une notification envoyée à tous les abonnés (visiteurs et joueurs).

« L’assistant » désigne Claude ou Codex : les règles sont les mêmes pour les deux.

## Qui reçoit les notifications

- Tous les appareils qui ont **activé les notifications** sur le site, visiteurs comme joueurs.
- Sur iPhone, il faut aussi avoir **installé l'app** (Safari → Partager → « Sur l'écran d'accueil »).
- Les **convocations** sont à part : elles partent automatiquement aux seuls joueurs retenus, quand le coach publie la composition.

## Marche à suivre

1. **Envoyer le contenu à l’assistant** : l'actualité, ou la fiche de statistiques.
2. **L’assistant l’ajoute au site.** À cette étape, **aucune notification ne part**.
3. **Vérifier la page** sur le site.
4. **Envoyer « ESI BASKET »** à l’assistant, en précisant le contenu à notifier.
5. L’assistant ajoute la notification et met le site à jour.
6. **La notification part dès la première visite** du site après la mise à jour, en général en quelques minutes.

> Sans « ESI BASKET », rien n'est jamais envoyé.

## Format pour un match : deux notifications séparées

**1. Le résultat**

> L'ESI s'impose face à l'E. Projet (57-34).

Un clic ouvre l'article de la victoire.

**2. Le MVP**

> MVP : KOUAO Chris-Ivann (14/02/05).

Les trois nombres sont **points / rebonds / passes**. Un clic ouvre l'article MVP.

## Avant chaque envoi, l’assistant vérifie

- **Le score** : il est comparé à celui enregistré dans la base. Une faute de frappe, comme 57-24 au lieu de 57-34, est signalée avant l'envoi.
- **Les statistiques du MVP** : elles sont comparées à la fiche du match.
- **Le contenu à notifier** : si « ESI BASKET » arrive sans préciser lequel, l’assistant demande avant d'envoyer.

## Garde-fous automatiques

| Règle | Effet |
|---|---|
| Envoi unique | Une notification ne part **qu'une seule fois**, même si des centaines de personnes ouvrent le site en même temps. |
| Limite de 3 jours | Une notification ajoutée il y a plus de 3 jours n'est **jamais** envoyée, même par erreur. |
| Heure programmée | Sur demande, une notification peut attendre une heure précise (ex. « samedi à 18h »). |
| Irréversible | Une notification envoyée ne peut pas être reprise : d'où la vérification avant « ESI BASKET ». |

## Bonnes pratiques

- **Réserver les notifications aux temps forts** : résultat, MVP, grande annonce. Trop de notifications poussent les gens à les désactiver.
- **Pas de doublon** : un même match ne doit pas donner plus de deux notifications (résultat et MVP).
- **Relire le texte** : une notification part telle quelle chez tout le monde.

## Pour l’assistant (technique)

- Les annonces sont dans `lib/data/announcements.ts` : un `id` unique jamais réutilisé, la `date` du jour, puis `title`, `body` et `url`. Le champ `notBefore` est optionnel.
- L'envoi unique repose sur la table `push_announcements` (migration 047).
- L'envoi est déclenché après l'affichage d'une page (`app/layout.tsx` → `deliverPendingAnnouncements`).
