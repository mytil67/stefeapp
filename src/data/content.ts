import repaDashboard from '../assets/projets/repa-tableau-de-bord.webp'
import repaRegimes from '../assets/projets/repa-suivi-par-regime.webp'

export interface ProjectCapture {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

export interface AppProject {
  id: string
  name: string
  tagline: string
  description: string
  summary: string
  question: string
  category: string
  invitation: string
  url?: string
  github?: string
  captures?: ProjectCapture[]
}

export const APPS: AppProject[] = [
  {
    id: 'nodrive',
    name: 'NODRIVE',
    tagline: 'Transfert chiffré éphémère',
    summary: 'Partager un fichier ou du texte avec un code temporaire, sans créer de compte.',
    question: 'Comment passer d’un appareil à l’autre sans laisser une copie en ligne ?',
    description: 'Transfert de fichiers temporaire et chiffré de bout en bout (AES-256-GCM, PBKDF2 600 000 itérations) entre deux machines — sans compte, sans installation, via un code à 6 caractères ou en CLI. Suppression automatique dès le premier téléchargement.',
    category: 'CRYPTO · OPEN SOURCE',
    invitation: 'Des documents sensibles à transmettre simplement ? Parlons d’un outil adapté.',
    url: 'https://nodrive.cc',
    github: 'https://github.com/mytil67/nodrive',
  },
  {
    id: 'flippy',
    name: 'FLIPPY',
    tagline: 'Radar aérien autour de Strasbourg',
    category: 'AVIATION · CARTOGRAPHIE',
    invitation: 'Des données en direct à rendre lisibles sur une carte ? Parlons-en.',
    summary: 'Suivre les avions dans un rayon de 100 km autour de Schiltigheim et collectionner les vols observés.',
    question: 'Quel avion vient de passer au-dessus de chez moi ?',
    description: 'Sur la carte de Flippy, un clic sur un avion ouvre son billet de vol, indique sa position et affiche sa trajectoire lorsque la trace ADS-B est disponible. La collection permet ensuite de retrouver les vols capturés par liaison, compagnie ou modèle d’avion.',
    url: 'https://flippy.stefe.app/',
  },
  {
    id: 'repa',
    name: 'REPA',
    tagline: 'Tableau de bord des repas scolaires',
    summary: 'Analyser les volumes de repas scolaires, suivre les tendances et repérer les écarts par établissement.',
    question: 'Comment repérer une variation des commandes de repas dans une école ?',
    description: 'REPA transforme les données de commandes de cantine en indicateurs de pilotage. Le tableau de bord compare les volumes par semaine et par régime. Les équipes peuvent filtrer par école, niveau ou territoire, puis consulter les alertes pour identifier les sites à vérifier. L’objectif : faciliter l’analyse des écarts et concentrer l’attention sur les situations qui nécessitent un suivi.',
    category: 'DATA · ÉDUCATION',
    invitation: 'Des commandes ou des volumes à suivre dans plusieurs sites ? Parlons d’un tableau de bord adapté.',
    captures: [
      {
        src: repaDashboard, width: 1900, height: 740,
        alt: 'Tableau de bord de REPA : sites en alerte, filtres et volumes de repas.',
        caption: 'Le tableau de bord signale les sites à vérifier et résume les volumes.',
      },
      {
        src: repaRegimes, width: 1900, height: 820,
        alt: 'Suivi par régime dans REPA : une courbe hebdomadaire pour chaque type de repas.',
        caption: 'Le suivi par régime compare les commandes semaine après semaine.',
      },
    ],
  },
  {
    id: 'oasis',
    name: 'OASIS',
    tagline: 'Inscriptions scolaires',
    summary: 'Comparer les inscriptions et suivre les demandes de dérogation.',
    question: 'Comment passer des chiffres de la ville à ceux d’une seule école ?',
    description: 'Les équipes partent du bilan des inscriptions de la ville, choisissent une année puis filtrent par secteur et par école. Elles peuvent ainsi examiner les demandes de dérogation dans le contexte de chaque établissement.',
    category: 'DATA · SERVICE PUBLIC',
    invitation: 'Des inscriptions ou des demandes à suivre par secteur ? Parlons d’un outil adapté.',
  },
  {
    id: 'zapi',
    name: 'ZAPI',
    tagline: 'Suivi de 800 iPads',
    summary: 'Tableau de bord de suivi d’un parc de 800 iPads répartis dans les écoles.',
    question: 'Comment suivre un parc réparti entre plusieurs établissements ?',
    description: 'ZAPI regroupe les statistiques des 800 iPads déployés dans les écoles pour transformer des données de parc en indicateurs lisibles. La vue par établissement permet de comparer la répartition des tablettes sans perdre de vue l’ensemble du parc.',
    category: 'PARC NUMÉRIQUE',
    invitation: 'Du matériel réparti entre plusieurs sites ? Parlons d’un suivi adapté.',
  },
  {
    id: 'credi',
    name: 'CREDI',
    tagline: 'Lecture PDF auto',
    summary: 'Automatiser l’extraction des commandes PDF et alimenter le tableau de bord REPA.',
    question: 'Comment éviter de recopier chaque commande à la main ?',
    description: 'CREDI lit les bons de commande au format PDF et synchronise leur contenu avec REPA. Les équipes retrouvent les données dans le tableau de bord des repas sans avoir à les ressaisir.',
    category: 'AUTOMATISATION',
    invitation: 'Des PDF recopiés à la main chaque semaine ? Parlons de leur lecture automatique.',
  },
  {
    id: 'codec',
    name: 'CODEC',
    tagline: 'Conseils d\u2019école',
    summary: 'Préparer les réunions et retrouver les comptes rendus.',
    question: 'Comment rassembler les documents avant et après un conseil ?',
    description: 'Chaque conseil s’organise autour d’une date, d’une liste de participants et de documents de travail. Après la séance, le compte rendu rejoint les autres éléments du conseil.',
    category: 'COLLABORATION',
    invitation: 'Des réunions et des comptes rendus à organiser ? Parlons d’un espace adapté.',
  },
  {
    id: 'qrcode',
    name: 'QRCODE',
    tagline: 'Questions-réponses',
    summary: 'Garder une trace des échanges des conseils d’école.',
    question: 'Comment retrouver la réponse apportée à une question en réunion ?',
    description: 'Le suivi associe chaque question du conseil d’école à sa réponse. Les équipes peuvent reprendre un échange et consulter la réponse déjà apportée.',
    category: 'SUIVI · TRANSPARENCE',
    invitation: 'Des questions à suivre jusqu’à leur réponse ? Parlons d’un outil adapté.',
  },
  {
    id: 'copro',
    name: 'COPRO',
    tagline: 'Gestion de copropriété',
    summary: 'Suivre les charges, les versements et les documents d’une copropriété.',
    question: 'Comment donner à chacun une vue claire des comptes de l’immeuble ?',
    description: 'Le syndic bénévole suit les factures, les opérations bancaires et les assemblées. Chaque propriétaire retrouve ses versements, sa part des charges et les documents communs, avec un accès limité à ses propres lots. La connexion se fait par un code reçu par e-mail.',
    category: 'GESTION · COPROPRIÉTÉ',
    invitation: 'Une copropriété ou une association à gérer plus clairement ? Parlons d’un espace adapté.',
  },
  {
    id: 'voxcloud',
    name: 'VOX',
    tagline: 'Plateforme chorales',
    summary: 'Réunir les partitions et les dates de répétition pour les choristes.',
    question: 'Comment préparer une répétition sans chercher les partitions dans ses messages ?',
    description: 'Les choristes retrouvent le calendrier des répétitions et les partitions sur la même plateforme. Un espace de communication complète ces deux outils pour les échanges du groupe.',
    category: 'MUSIQUE · COLLECTIF',
    invitation: 'Un groupe, une association ou un collectif à réunir en ligne ? Parlons d’un espace adapté.',
    url: 'https://vox-cloud.com',
  },
  {
    id: 'bauhaus',
    name: 'BAUHAUS',
    tagline: 'Design créatif',
    summary: 'Composer avec les formes simples et les couleurs franches.',
    question: 'Comment créer du rythme avec un minimum de formes ?',
    description: 'Cette exploration graphique joue sur la répétition des formes, les contrastes de couleur et les rapports de taille. Le projet en ligne permet de découvrir les compositions.',
    category: 'DESIGN · EXPÉRIMENTATION',
    invitation: 'Une identité visuelle ou un univers graphique à créer ? Parlons-en.',
    url: 'https://bauhaus.stefe.app',
  },
  {
    id: 'studio',
    name: 'STUDIO',
    tagline: 'Labo technique',
    summary: 'Tester de nouvelles idées dans des prototypes.',
    question: 'Comment évaluer une piste technique avant de l’intégrer à un projet ?',
    description: 'Je rassemble dans ce laboratoire mes essais techniques et graphiques. Chaque prototype me permet de tester une idée à petite échelle avant de décider de la suite.',
    category: 'R&D · PROTOTYPAGE',
    invitation: 'Une idée à tester avant de se lancer ? Parlons d’un prototype.',
    url: 'https://studio.stefe.app',
  },
]

export const projectPath = (id: string) => '/projets/' + id
