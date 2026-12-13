// نماذج محاكاة جديدة: Sujet 3 لكل مستوى من A1 إلى B2، ونموذج DALF C1 مبسّط
import type { DExam } from './delfData';

const A1_PE_GRID: [string, number][] = [
  ['Respect de la consigne', 2],
  ['Correction sociolinguistique (saluer, prendre congé)', 2],
  ['Capacité à informer / décrire', 4],
  ['Lexique / orthographe lexicale', 3],
  ['Morphosyntaxe / orthographe grammaticale', 3],
  ['Cohérence et cohésion', 1],
];

export const DELF_MORE: DExam[] = [
  {
    id: 'a1-s3',
    lv: 'A1',
    title: 'DELF A1 — Sujet 3',
    total: '1 h 20 (épreuves collectives) + 5 à 7 min (oral)',
    co: {
      dur: '20 min',
      ex: [
        {
          c: 'Document 1 — Message vocal — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Salut Inès, c’est Karim. Je suis malade aujourd’hui, je ne peux pas venir au cours de français. Tu peux me donner les devoirs ? Mon numéro, c’est le 06 45 12 38 90. Merci et à demain !',
          q: [
            { t: 'mc', q: 'Pourquoi Karim appelle-t-il ?', o: ['Il est malade', 'Il est en retard', 'Il est en vacances'], a: 0, p: 1 },
            { t: 'mc', q: 'Karim ne peut pas aller…', o: ['au travail', 'au cours de français', 'au cinéma'], a: 1, p: 1 },
            { t: 'mc', q: 'Qu’est-ce que Karim demande ?', o: ['Un livre', 'Les devoirs', 'Un rendez-vous'], a: 1, p: 1 },
            { t: 'sa', q: 'Complétez le numéro : 06 45 12 __ 90', acc: ['38', 'trente-huit', 'trente huit'], p: 1 },
          ],
        },
        {
          c: 'Document 2 — Annonce à la gare — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Mesdames et messieurs, le train numéro 4512 à destination de Lille partira du quai numéro 3 à quatorze heures quinze. Attention, ce train a dix minutes de retard.',
          q: [
            { t: 'mc', q: 'Le train va à…', o: ['Lyon', 'Lille', 'Lens'], a: 1, p: 1 },
            { t: 'mc', q: 'Quel quai ?', o: ['Quai 2', 'Quai 3', 'Quai 13'], a: 1, p: 1 },
            { t: 'mc', q: 'Heure de départ prévue :', o: ['14 h 15', '4 h 15', '14 h 50'], a: 0, p: 1 },
            { t: 'mc', q: 'Quel est le problème ?', o: ['Le train est annulé', 'Le train a du retard', 'Le quai a changé'], a: 1, p: 1 },
          ],
        },
        {
          c: 'Document 3 — Dialogue dans un magasin — Écoutez le document (deux écoutes) puis répondez.',
          a: '— Bonjour madame, je cherche un pull pour mon fils. — Quelle taille ? — Il a dix ans. — Nous avons ce pull bleu à vingt-cinq euros. — Parfait, je le prends. Je peux payer par carte ? — Oui, bien sûr.',
          q: [
            { t: 'mc', q: 'La cliente cherche…', o: ['une robe', 'un pull', 'un manteau'], a: 1, p: 1 },
            { t: 'mc', q: 'C’est pour…', o: ['son fils', 'sa fille', 'son mari'], a: 0, p: 1 },
            { t: 'mc', q: 'De quelle couleur ?', o: ['rouge', 'vert', 'bleu'], a: 2, p: 1 },
            { t: 'mc', q: 'Quel est le prix ?', o: ['15 €', '25 €', '35 €'], a: 1, p: 1 },
            { t: 'mc', q: 'Elle paie…', o: ['en espèces', 'par carte', 'par chèque'], a: 1, p: 1 },
          ],
        },
      ],
    },
    ce: {
      dur: '30 min',
      ex: [
        {
          c: 'Exercice 1 — Lisez le message puis répondez.',
          d: 'Salut Léa ! Samedi, c’est l’anniversaire de Tom. On fait une fête chez moi à 20 heures. Tu peux apporter une boisson ? Moi, je prépare un gâteau au chocolat. Mon adresse : 12, rue des Lilas. N’oublie pas : c’est une surprise, ne dis rien à Tom ! Bises, Julie',
          q: [
            { t: 'mc', q: 'Julie organise…', o: ['un dîner au restaurant', 'une fête d’anniversaire', 'un voyage'], a: 1, p: 1 },
            { t: 'sa', q: 'Quel jour ?', acc: ['samedi'], p: 1 },
            { t: 'mc', q: 'Léa doit apporter…', o: ['un gâteau', 'une boisson', 'un cadeau'], a: 1, p: 1 },
            { t: 'sa', q: 'À quelle heure commence la fête ?', acc: ['20 heures', '20h', '20 h', 'vingt heures'], p: 1 },
            { t: 'vf', q: 'Tom est au courant de la fête.', a: false, j: ['c est une surprise', 'ne dis rien a tom'], p: 1 },
          ],
        },
        {
          c: 'Exercice 2 — Lisez les horaires de la piscine puis répondez.',
          d: 'Piscine municipale — Horaires : lundi, mardi, jeudi : 12 h – 20 h. Mercredi : 9 h – 18 h (cours pour enfants le matin). Vendredi : 12 h – 22 h. Samedi et dimanche : 9 h – 19 h. Fermée les jours fériés. Entrée : adultes 4 €, enfants 2 €.',
          q: [
            { t: 'mc', q: 'Le mercredi matin, il y a…', o: ['des cours pour enfants', 'des cours pour adultes', 'une fermeture'], a: 0, p: 1 },
            { t: 'mc', q: 'Quel jour la piscine ferme-t-elle le plus tard ?', o: ['lundi', 'vendredi', 'dimanche'], a: 1, p: 1 },
            { t: 'sa', q: 'Combien coûte l’entrée pour un adulte ?', acc: ['4 euros', '4 €', '4', 'quatre euros'], p: 1 },
            { t: 'vf', q: 'La piscine est ouverte les jours fériés.', a: false, j: ['fermee les jours feries'], p: 1 },
          ],
        },
        {
          c: 'Exercice 3 — Lisez l’annonce puis répondez.',
          d: 'Cherche colocataire ! Appartement de 60 m² près de l’université, deux chambres, cuisine équipée, balcon. Loyer : 350 € par mois, charges comprises. Non-fumeur. Animaux interdits. Contact : Samir, 07 22 33 44 55, après 18 h.',
          q: [
            { t: 'mc', q: 'L’appartement est près…', o: ['de la gare', 'de l’université', 'de l’hôpital'], a: 1, p: 1 },
            { t: 'sa', q: 'Combien de chambres ?', acc: ['deux', '2', 'deux chambres'], p: 1 },
            { t: 'mc', q: 'Le loyer est de…', o: ['250 €', '350 €', '530 €'], a: 1, p: 1 },
            { t: 'vf', q: 'On peut avoir un chat.', a: false, j: ['animaux interdits'], p: 1 },
            { t: 'mc', q: 'Quand faut-il appeler Samir ?', o: ['le matin', 'après 18 h', 'à midi'], a: 1, p: 1 },
          ],
        },
      ],
    },
    pe: {
      dur: '30 min',
      tasks: [
        { c: 'Exercice 1 — Vous vous inscrivez dans un club de sport. Complétez la fiche.', form: ['Nom', 'Prénom', 'Âge', 'Nationalité', 'Adresse e-mail', 'Sport choisi', 'Jours disponibles'], p: 10 },
        {
          c: 'Exercice 2 — Vous êtes en vacances. Vous écrivez une carte postale à un ami : où vous êtes, le temps qu’il fait, vos activités (40 mots minimum).',
          min: 40,
          max: 60,
          p: 15,
          grid: A1_PE_GRID,
        },
      ],
    },
    po: {
      prep: '10 min (partie 3)',
      dur: '5 à 7 min',
      tasks: [
        { t: 'Entretien dirigé', d: 'قدّم نفسك: الاسم، العمر، السكن، العمل أو الدراسة، الهوايات.', model: 'Je m’appelle Sara, j’ai vingt-quatre ans. J’habite à Marseille. Je suis étudiante en informatique. J’aime la natation et le cinéma.' },
        { t: 'Échange d’informations', d: 'اطرح أسئلة على الممتحن انطلاقاً من الكلمات: famille, sport, week-end, cuisine, transport.', model: 'Vous avez des enfants ? Vous faites du sport ? Qu’est-ce que vous faites le week-end ? Vous aimez cuisiner ? Comment allez-vous au travail ?' },
        { t: 'Dialogue simulé', d: 'في مخبز: اطلب خبزاً وحلويات، واسأل عن السعر وادفع.', model: 'Bonjour ! Je voudrais une baguette et deux croissants, s’il vous plaît. C’est combien ? Voilà dix euros. Merci, bonne journée !' },
      ],
      grid: [
        ['Entretien dirigé : se présenter, répondre', 5],
        ['Échange : poser des questions', 4],
        ['Dialogue : demander, acheter, payer', 4],
        ['Lexique', 3.5],
        ['Morphosyntaxe', 3.5],
        ['Phonétique (prononciation, intonation)', 3],
        ['Interaction (politesse, réactions)', 2],
      ],
    },
  },

  {
    id: 'a2-s3',
    lv: 'A2',
    title: 'DELF A2 — Sujet 3',
    total: '1 h 40 (épreuves collectives) + 6 à 8 min (oral)',
    co: {
      dur: '25 min',
      ex: [
        {
          c: 'Document 1 — Information à la radio — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Ce week-end, la ville organise la fête du vélo. Samedi, de dix heures à dix-huit heures, le centre-ville sera fermé aux voitures. Des balades gratuites partiront de la place du marché toutes les heures. Pour les enfants, un atelier de réparation est prévu à la bibliothèque. Pensez à apporter votre casque !',
          q: [
            { t: 'mc', q: 'Quel événement est annoncé ?', o: ['une fête du vélo', 'un marché de Noël', 'un concert'], a: 0, p: 1 },
            { t: 'mc', q: 'Samedi, le centre-ville sera…', o: ['fermé aux voitures', 'fermé aux piétons', 'payant'], a: 0, p: 1 },
            { t: 'sa', q: 'D’où partent les balades ?', acc: ['place du marche', 'de la place du marche', 'la place du marche'], p: 1.5 },
            { t: 'mc', q: 'L’atelier pour enfants a lieu…', o: ['à l’école', 'à la bibliothèque', 'au parc'], a: 1, p: 1 },
            { t: 'mc', q: 'Il faut apporter…', o: ['un pique-nique', 'un casque', 'un ticket'], a: 1, p: 1 },
          ],
        },
        {
          c: 'Document 2 — Conversation téléphonique — Écoutez le document (deux écoutes) puis répondez.',
          a: '— Allô, cabinet du docteur Martin, bonjour. — Bonjour, je voudrais prendre rendez-vous, j’ai mal à la gorge depuis trois jours. — Le docteur peut vous recevoir demain à seize heures trente. — Demain, je travaille jusqu’à dix-sept heures. Vous avez autre chose ? — Jeudi matin à neuf heures ? — Parfait. — Votre nom, s’il vous plaît ? — Dubois, Claire Dubois.',
          q: [
            { t: 'mc', q: 'La patiente a mal…', o: ['à la tête', 'à la gorge', 'au dos'], a: 1, p: 1 },
            { t: 'sa', q: 'Depuis combien de temps ?', acc: ['trois jours', '3 jours', 'depuis trois jours'], p: 1 },
            { t: 'mc', q: 'Pourquoi refuse-t-elle le premier rendez-vous ?', o: ['Elle travaille', 'Elle part en voyage', 'Elle a cours'], a: 0, p: 1 },
            { t: 'mc', q: 'Le rendez-vous final est…', o: ['demain à 16 h 30', 'jeudi à 9 h', 'vendredi à 9 h'], a: 1, p: 1.5 },
          ],
        },
        {
          c: 'Document 3 — Témoignage — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Avant, j’habitais à Paris. J’avais un petit studio et je prenais le métro tous les jours. L’année dernière, j’ai déménagé à la campagne. Maintenant, j’ai une maison avec un jardin, mais je dois prendre la voiture pour tout. Ce qui me manque, ce sont les cinémas et mes amis.',
          q: [
            { t: 'mc', q: 'Avant, la personne vivait…', o: ['à la campagne', 'à Paris', 'à l’étranger'], a: 1, p: 1 },
            { t: 'mc', q: 'Quand a-t-elle déménagé ?', o: ['le mois dernier', 'l’année dernière', 'il y a dix ans'], a: 1, p: 1 },
            { t: 'mc', q: 'Quel est l’inconvénient actuel ?', o: ['le bruit', 'la voiture obligatoire', 'le prix'], a: 1, p: 1 },
            { t: 'mc', q: 'Qu’est-ce qui lui manque ?', o: ['le jardin', 'les cinémas et ses amis', 'son travail'], a: 1, p: 1 },
          ],
        },
      ],
    },
    ce: {
      dur: '30 min',
      ex: [
        {
          c: 'Exercice 1 — Lisez le courriel puis répondez.',
          d: 'Bonjour à tous, comme chaque année, notre entreprise organise un repas de fin d’année. Il aura lieu le vendredi 15 décembre à 19 h au restaurant Le Jardin, 8 avenue Victor Hugo. Le repas est offert, mais les boissons sont à votre charge. Merci de confirmer votre présence avant le 1er décembre auprès de Nadia, à l’accueil. Vous pouvez venir accompagné. Bonne journée, La direction',
          q: [
            { t: 'mc', q: 'Il s’agit…', o: ['d’une réunion', 'd’un repas de fin d’année', 'd’une formation'], a: 1, p: 1 },
            { t: 'sa', q: 'Quel jour ?', acc: ['vendredi 15 decembre', 'le vendredi 15 decembre', '15 decembre'], p: 1 },
            { t: 'vf', q: 'Les boissons sont gratuites.', a: false, j: ['les boissons sont a votre charge'], p: 1.5 },
            { t: 'sa', q: 'Avant quelle date faut-il répondre ?', acc: ['1er decembre', 'le 1er decembre', '1 decembre'], p: 1 },
            { t: 'mc', q: 'On peut venir…', o: ['seul uniquement', 'accompagné', 'seulement avec ses enfants'], a: 1, p: 1 },
          ],
        },
        {
          c: 'Exercice 2 — Lisez l’article puis répondez.',
          d: 'De plus en plus de jeunes Français choisissent de faire une année de césure entre le lycée et l’université. Pendant cette année, ils voyagent, travaillent ou font du bénévolat. Selon une étude récente, 70 % d’entre eux disent que cette expérience les a aidés à choisir leurs études. Mais attention : une année de césure coûte cher, et certains parents ont peur que leurs enfants perdent l’habitude d’étudier.',
          q: [
            { t: 'mc', q: 'L’année de césure se place…', o: ['après l’université', 'entre le lycée et l’université', 'pendant le lycée'], a: 1, p: 1 },
            { t: 'mc', q: 'Quelles activités sont citées ?', o: ['voyager, travailler, faire du bénévolat', 'dormir et lire', 'faire du sport'], a: 0, p: 1 },
            { t: 'sa', q: 'Quel pourcentage dit que l’expérience les a aidés ?', acc: ['70', '70 %', '70%', 'soixante-dix pour cent'], p: 1 },
            { t: 'vf', q: 'Tous les parents sont favorables.', a: false, j: ['certains parents ont peur'], p: 1.5 },
            { t: 'mc', q: 'Quel inconvénient est cité ?', o: ['le prix', 'le climat', 'la langue'], a: 0, p: 1 },
          ],
        },
        {
          c: 'Exercice 3 — Lisez le règlement puis répondez.',
          d: 'Bibliothèque universitaire — Règlement. Vous pouvez emprunter 5 livres pendant 3 semaines. Les DVD sont empruntables 1 semaine. En cas de retard, vous ne pouvez plus emprunter pendant 15 jours. Les téléphones doivent être en mode silencieux. Il est interdit de manger dans les salles de lecture, mais une cafétéria est à votre disposition au rez-de-chaussée.',
          q: [
            { t: 'sa', q: 'Combien de livres peut-on emprunter ?', acc: ['5', 'cinq', '5 livres', 'cinq livres'], p: 1 },
            { t: 'mc', q: 'On peut garder un DVD…', o: ['1 semaine', '3 semaines', '15 jours'], a: 0, p: 1 },
            { t: 'mc', q: 'En cas de retard…', o: ['on paie une amende', 'on ne peut plus emprunter pendant 15 jours', 'la carte est supprimée'], a: 1, p: 1 },
            { t: 'vf', q: 'On peut manger dans les salles de lecture.', a: false, j: ['il est interdit de manger dans les salles de lecture'], p: 1.5 },
          ],
        },
      ],
    },
    pe: {
      dur: '45 min',
      tasks: [
        {
          c: 'Exercice 1 — Vous avez passé un week-end dans une ville française. Vous racontez ce week-end sur votre blog : où, avec qui, ce que vous avez fait et vos impressions (60 à 80 mots).',
          min: 60,
          max: 80,
          p: 13,
          grid: [
            ['Respect de la consigne', 1],
            ['Capacité à raconter et à décrire', 4],
            ['Capacité à donner ses impressions', 2],
            ['Lexique', 2],
            ['Morphosyntaxe (passé composé, imparfait)', 2.5],
            ['Cohérence et cohésion', 1.5],
          ],
        },
        {
          c: 'Exercice 2 — Un collègue vous invite à son mariage, mais vous ne pouvez pas venir. Vous lui écrivez pour le remercier, vous excuser, expliquer pourquoi et proposer une autre rencontre (60 à 80 mots).',
          min: 60,
          max: 80,
          p: 12,
          grid: [
            ['Respect de la consigne', 1],
            ['Correction sociolinguistique', 1],
            ['Capacité à interagir (remercier, s’excuser, proposer)', 4],
            ['Lexique', 2],
            ['Morphosyntaxe', 2.5],
            ['Cohérence et cohésion', 1.5],
          ],
        },
      ],
    },
    po: {
      prep: '10 min',
      dur: '6 à 8 min',
      tasks: [
        { t: 'Entretien dirigé', d: 'تحدث عن نفسك وعن دراستك أو عملك وعاداتك اليومية.', model: 'Je m’appelle Omar, je suis infirmier dans un hôpital. Je travaille souvent la nuit, alors je dors le matin. Le week-end, je joue au football avec des amis.' },
        { t: 'Monologue suivi', d: 'Parlez d’un voyage qui vous a marqué. صف رحلة تركت أثراً فيك.', model: 'Il y a deux ans, je suis allé en Tunisie avec ma famille. Nous avons visité Tunis et nous avons nagé à Hammamet. J’ai adoré la cuisine et l’accueil des gens.' },
        { t: 'Exercice en interaction', d: 'Vous voulez louer un vélo pour une journée. استأجر دراجة: اسأل عن السعر والمدة والضمان.', model: 'Bonjour, je voudrais louer un vélo pour la journée. C’est combien ? Il faut laisser une caution ? Je dois le rapporter à quelle heure ?' },
      ],
      grid: [
        ['Entretien dirigé', 3],
        ['Monologue suivi : décrire, raconter', 5],
        ['Interaction : demander, négocier', 4],
        ['Lexique', 4],
        ['Morphosyntaxe', 4.5],
        ['Phonétique', 2.5],
        ['Interaction (politesse, reformulation)', 2],
      ],
    },
  },

  {
    id: 'b1-s3',
    lv: 'B1',
    title: 'DELF B1 — Sujet 3',
    total: '1 h 55 (épreuves collectives) + 15 min (oral)',
    co: {
      dur: '25 min',
      ex: [
        {
          c: 'Document 1 — Extrait d’une émission de radio — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Aujourd’hui, nous parlons du télétravail. Depuis quelques années, près d’un salarié sur quatre travaille au moins un jour par semaine à la maison. Les avantages sont connus : moins de temps dans les transports, plus de concentration. Mais les psychologues alertent sur l’isolement : sans collègues, certains salariés se sentent seuls et ont du mal à séparer vie professionnelle et vie privée. La solution, selon eux ? Un équilibre avec deux ou trois jours au bureau.',
          q: [
            { t: 'mc', q: 'Le sujet de l’émission :', o: ['les transports', 'le télétravail', 'les vacances'], a: 1, p: 1 },
            { t: 'mc', q: 'Proportion de salariés concernés :', o: ['un sur deux', 'un sur quatre', 'un sur dix'], a: 1, p: 1 },
            { t: 'mc', q: 'Un avantage cité :', o: ['un meilleur salaire', 'moins de temps dans les transports', 'plus de vacances'], a: 1, p: 1 },
            { t: 'sa', q: 'Quel risque signalent les psychologues ?', acc: ['l isolement', 'isolement', 'se sentir seul', 'la solitude'], p: 1.5 },
            { t: 'mc', q: 'La solution proposée :', o: ['supprimer le télétravail', 'deux ou trois jours au bureau', 'travailler le week-end'], a: 1, p: 1.5 },
          ],
        },
        {
          c: 'Document 2 — Interview — Écoutez le document (deux écoutes) puis répondez.',
          a: '— Léa, vous avez ouvert une épicerie sans emballages. Pourquoi ? — J’étais fatiguée de jeter des sacs plastiques chaque semaine. Ici, les clients viennent avec leurs bocaux et achètent juste la quantité nécessaire. — Ça marche ? — Au début, c’était difficile, les gens étaient sceptiques. Aujourd’hui, j’ai trois cents clients réguliers et je vais embaucher une deuxième personne. — Votre conseil pour les débutants ? — Commencez petit : remplacez un seul produit, par exemple les pâtes ou le riz.',
          q: [
            { t: 'mc', q: 'La particularité de l’épicerie :', o: ['produits bio uniquement', 'sans emballages', 'ouverte la nuit'], a: 1, p: 1 },
            { t: 'mc', q: 'Les clients apportent…', o: ['leurs bocaux', 'leurs sacs plastiques', 'rien du tout'], a: 0, p: 1 },
            { t: 'vf', q: 'Le projet a eu du succès dès le début.', a: false, j: ['au debut c etait difficile', 'les gens etaient sceptiques'], p: 2 },
            { t: 'sa', q: 'Combien de clients réguliers ?', acc: ['300', 'trois cents', 'trois cents clients', '300 clients'], p: 1 },
            { t: 'mc', q: 'Son conseil :', o: ['tout changer d’un coup', 'commencer par un seul produit', 'acheter en ligne'], a: 1, p: 1.5 },
          ],
        },
      ],
    },
    ce: {
      dur: '35 min',
      ex: [
        {
          c: 'Exercice 1 — Lisez les annonces. Choisissez l’atelier qui convient à chaque personne.',
          d: 'A) Atelier cuisine du monde : le mardi soir, 15 € la séance, ingrédients fournis. — B) Club de lecture : un samedi par mois, gratuit, à la médiathèque. — C) Cours de photo : le mercredi après-midi, 80 € le trimestre, appareil personnel obligatoire. — D) Jardinage collectif : le dimanche matin, gratuit, outils fournis, inscription obligatoire.',
          q: [
            { t: 'mc', q: 'Karim travaille en semaine, n’a pas de budget et adore lire.', o: ['A', 'B', 'C', 'D'], a: 1, p: 1.5 },
            { t: 'mc', q: 'Sofia veut apprendre à cuisiner des plats étrangers.', o: ['A', 'B', 'C', 'D'], a: 0, p: 1.5 },
            { t: 'mc', q: 'Paul a un appareil photo et il est libre le mercredi.', o: ['A', 'B', 'C', 'D'], a: 2, p: 1.5 },
            { t: 'mc', q: 'Inès veut être en plein air le week-end sans rien acheter.', o: ['A', 'B', 'C', 'D'], a: 3, p: 1.5 },
          ],
        },
        {
          c: 'Exercice 2 — Lisez l’article puis répondez.',
          d: 'Les écrans et le sommeil des adolescents. Selon une enquête menée auprès de 2 000 collégiens, un adolescent sur deux utilise son téléphone après 23 heures. Les chercheurs constatent que ces jeunes dorment en moyenne une heure de moins que les autres et ont plus de difficultés à se concentrer en classe. La lumière bleue des écrans retarde la sécrétion de mélatonine, l’hormone du sommeil. Les spécialistes recommandent de ranger les téléphones hors de la chambre au moins une heure avant le coucher. Certains collèges organisent déjà des « semaines sans écran », avec des résultats encourageants : les élèves disent se sentir plus reposés et plus attentifs.',
          q: [
            { t: 'mc', q: 'L’enquête concerne…', o: ['des étudiants', 'des collégiens', 'des parents'], a: 1, p: 1 },
            { t: 'sa', q: 'Quelle proportion utilise le téléphone après 23 h ?', acc: ['un sur deux', 'la moitie', '1 sur 2', '50 %', '50%'], p: 1.5 },
            { t: 'mc', q: 'Conséquence observée :', o: ['ils dorment une heure de moins', 'ils mangent moins', 'ils font plus de sport'], a: 0, p: 1.5 },
            { t: 'sa', q: 'Comment s’appelle l’hormone du sommeil ?', acc: ['melatonine', 'la melatonine'], p: 1.5 },
            { t: 'vf', q: 'Les semaines sans écran n’ont donné aucun résultat.', a: false, j: ['resultats encourageants', 'plus reposes et plus attentifs'], p: 2 },
            { t: 'mc', q: 'Le conseil des spécialistes :', o: ['éteindre la lumière', 'ranger le téléphone hors de la chambre', 'boire du lait chaud'], a: 1, p: 1.5 },
          ],
        },
      ],
    },
    pe: {
      dur: '45 min',
      tasks: [
        {
          c: 'Sur un forum, on demande : « Faut-il apprendre une langue étrangère dès l’école maternelle ? » Vous donnez votre opinion de manière argumentée, avec des exemples (160 à 180 mots).',
          min: 160,
          max: 200,
          p: 25,
          grid: [
            ['Respect de la consigne', 2],
            ['Capacité à présenter des faits', 4],
            ['Capacité à exprimer sa pensée', 4],
            ['Cohérence et cohésion', 3],
            ['Étendue du vocabulaire', 2],
            ['Maîtrise du vocabulaire', 2],
            ['Maîtrise de l’orthographe lexicale', 2],
            ['Degré d’élaboration des phrases', 2],
            ['Choix des temps et des modes', 2],
            ['Morphosyntaxe / orthographe grammaticale', 2],
          ],
        },
      ],
    },
    po: {
      prep: '10 min (partie 3)',
      dur: '15 min',
      tasks: [
        { t: 'Entretien dirigé', d: 'تحدث عن مسارك الدراسي أو المهني ومشاريعك.', model: 'J’ai fait des études de commerce et je travaille dans une agence de voyages. Dans deux ans, j’aimerais ouvrir ma propre agence, spécialisée dans le tourisme durable.' },
        { t: 'Exercice en interaction', d: 'Votre voisin fait du bruit tous les soirs. جارك يزعجك بالضجيج كل مساء: تحدّث معه بلباقة واقترح حلاً.', model: 'Bonsoir, excusez-moi de vous déranger. Je me lève très tôt pour travailler et j’entends beaucoup de musique le soir. Est-ce que ce serait possible de baisser le volume après 22 heures ? Merci beaucoup.' },
        { t: 'Expression d’un point de vue', d: '« Les voyages forment la jeunesse ». أبدِ رأيك وبرّره.', model: 'Je suis d’accord : voyager permet de découvrir d’autres cultures et de devenir autonome. Cependant, on peut aussi beaucoup apprendre sans partir loin, par exemple en rencontrant des étrangers dans sa ville.' },
      ],
      grid: [
        ['Entretien dirigé', 4],
        ['Interaction : convaincre, négocier', 5],
        ['Point de vue : argumenter', 5],
        ['Lexique', 3],
        ['Morphosyntaxe', 4],
        ['Phonétique', 4],
      ],
    },
  },

  {
    id: 'b2-s3',
    lv: 'B2',
    title: 'DELF B2 — Sujet 3',
    total: '2 h 30 (épreuves collectives) + 20 min (oral)',
    co: {
      dur: '30 min',
      ex: [
        {
          c: 'Document 1 — Débat radiophonique — Écoutez le document (deux écoutes) puis répondez.',
          a: '— Faut-il rendre les transports en commun gratuits ? Plusieurs villes françaises, comme Dunkerque, ont franchi le pas. — Le bilan y est plutôt positif : la fréquentation des bus a presque doublé en deux ans, et une partie des nouveaux usagers a renoncé à la voiture. — Mais qui paie ? La billetterie ne couvrait qu’une petite part du coût réel ; c’est donc l’impôt, notamment celui des entreprises, qui finance le dispositif. — Et pour les grandes métropoles ? — C’est plus délicat : les réseaux sont déjà saturés aux heures de pointe. La gratuité risquerait d’aggraver la situation sans investissements massifs.',
          q: [
            { t: 'mc', q: 'Le thème du débat :', o: ['la gratuité des transports', 'le prix de l’essence', 'les vélos électriques'], a: 0, p: 1.5 },
            { t: 'sa', q: 'Quelle ville est citée en exemple ?', acc: ['dunkerque'], p: 1.5 },
            { t: 'mc', q: 'Effet observé :', o: ['la fréquentation a presque doublé', 'des lignes ont été supprimées', 'les prix ont augmenté'], a: 0, p: 1.5 },
            { t: 'mc', q: 'Qui finance principalement la gratuité ?', o: ['les usagers', 'l’impôt, notamment celui des entreprises', 'l’Union européenne'], a: 1, p: 2 },
            { t: 'vf', q: 'La gratuité est facile à appliquer dans les grandes métropoles.', a: false, j: ['c est plus delicat', 'reseaux sont deja satures'], p: 2 },
            { t: 'mc', q: 'Condition évoquée pour les métropoles :', o: ['des investissements massifs', 'des tickets plus chers', 'moins de bus'], a: 0, p: 1.5 },
          ],
        },
        {
          c: 'Document 2 — Reportage — Écoutez le document une seule fois puis répondez.',
          a: 'Dans ce petit village du Jura, l’école allait fermer faute d’élèves. Le maire a eu une idée : proposer des logements à loyer réduit aux familles qui s’installent dans la commune. En trois ans, quinze familles sont arrivées, l’école compte désormais quarante élèves et une boulangerie a rouvert. Les habitants historiques, d’abord méfiants, reconnaissent aujourd’hui que le village a retrouvé une âme.',
          q: [
            { t: 'mc', q: 'Le problème de départ :', o: ['la fermeture de l’école', 'un manque d’eau', 'une usine polluante'], a: 0, p: 1.5 },
            { t: 'mc', q: 'La solution du maire :', o: ['des logements à loyer réduit', 'des bus gratuits', 'une nouvelle route'], a: 0, p: 1.5 },
            { t: 'sa', q: 'Combien d’élèves compte l’école aujourd’hui ?', acc: ['40', 'quarante', 'quarante eleves'], p: 1.5 },
            { t: 'mc', q: 'La réaction des anciens habitants :', o: ['d’abord méfiants, puis convaincus', 'hostiles jusqu’au bout', 'indifférents'], a: 0, p: 2 },
          ],
        },
      ],
    },
    ce: {
      dur: '1 h',
      ex: [
        {
          c: 'Exercice 1 — Lisez l’article puis répondez.',
          d: 'L’intelligence artificielle à l’école : menace ou chance ? Depuis l’arrivée des agents conversationnels, les enseignants s’interrogent. Certains y voient une machine à tricher : en quelques secondes, un élève peut obtenir une dissertation complète. D’autres estiment au contraire que l’outil, bien encadré, peut devenir un formidable tuteur, capable d’expliquer une notion autant de fois que nécessaire. Pour la chercheuse Claire Morel, le véritable enjeu n’est pas d’interdire, mais de transformer l’évaluation : « Si un devoir peut être fait entièrement par une machine, c’est peut-être que ce devoir ne mesurait pas ce qu’il prétendait mesurer. » Elle plaide pour davantage d’oraux, de travaux réalisés en classe et d’exercices où l’élève doit expliquer sa démarche. Reste une inquiétude partagée : les élèves les plus fragiles, moins autonomes, risquent de déléguer leur réflexion plutôt que de la développer.',
          q: [
            { t: 'mc', q: 'Le texte présente…', o: ['un seul point de vue', 'un débat avec des positions opposées', 'un mode d’emploi'], a: 1, p: 1.5 },
            { t: 'mc', q: 'La première crainte des enseignants :', o: ['la triche', 'le coût', 'les pannes'], a: 0, p: 1.5 },
            { t: 'mc', q: 'Un avantage selon certains :', o: ['un tuteur patient', 'moins de devoirs', 'des notes plus élevées'], a: 0, p: 1.5 },
            { t: 'vf', q: 'Claire Morel souhaite interdire l’IA à l’école.', a: false, j: ['le veritable enjeu n est pas d interdire', 'pas d interdire'], p: 2.5 },
            { t: 'sa', q: 'Citez une forme d’évaluation qu’elle propose.', acc: ['des oraux', 'oraux', 'travaux realises en classe', 'travaux en classe', 'expliquer sa demarche'], p: 2 },
            { t: 'mc', q: 'L’inquiétude finale :', o: ['les élèves fragiles délèguent leur réflexion', 'les enseignants perdent leur emploi', 'les écoles manquent d’ordinateurs'], a: 0, p: 2 },
            { t: 'mc', q: 'Le ton de l’article est…', o: ['nuancé', 'enthousiaste', 'alarmiste'], a: 0, p: 1 },
          ],
        },
        {
          c: 'Exercice 2 — Lisez le texte puis répondez.',
          d: 'Faut-il limiter le tourisme de masse ? À Venise, à Barcelone ou à Amsterdam, les habitants se plaignent : loyers en hausse à cause des locations de courte durée, rues saturées, commerces de proximité remplacés par des boutiques de souvenirs. Plusieurs municipalités ont réagi : taxe d’entrée, limitation des locations saisonnières, interdiction des grands navires de croisière. Les professionnels du secteur dénoncent des mesures qui menacent des milliers d’emplois. Pourtant, une partie d’entre eux reconnaît qu’un tourisme mieux réparti dans le temps et dans l’espace serait bénéfique à tous, y compris aux visiteurs, lassés de files d’attente interminables.',
          q: [
            { t: 'mc', q: 'Le problème principal :', o: ['le tourisme de masse', 'la pollution industrielle', 'le chômage'], a: 0, p: 1.5 },
            { t: 'sa', q: 'Citez une conséquence pour les habitants.', acc: ['loyers en hausse', 'hausse des loyers', 'rues saturees', 'commerces remplaces', 'boutiques de souvenirs'], p: 2 },
            { t: 'mc', q: 'Une mesure prise par des villes :', o: ['une taxe d’entrée', 'la fermeture des musées', 'la gratuité des hôtels'], a: 0, p: 1.5 },
            { t: 'vf', q: 'Tous les professionnels rejettent l’idée d’un tourisme mieux réparti.', a: false, j: ['une partie d entre eux reconnait', 'serait benefique a tous'], p: 2.5 },
          ],
        },
      ],
    },
    pe: {
      dur: '1 h',
      tasks: [
        {
          c: 'Votre ville envisage d’interdire les voitures dans le centre historique. Vous écrivez au maire une lettre formelle pour donner votre avis argumenté, en tenant compte des intérêts des commerçants et des habitants (250 mots minimum).',
          min: 250,
          max: 320,
          p: 25,
          grid: [
            ['Respect de la consigne', 2],
            ['Correction sociolinguistique', 2],
            ['Capacité à argumenter une prise de position', 4],
            ['Cohérence et cohésion', 3],
            ['Étendue du vocabulaire', 2],
            ['Maîtrise du vocabulaire', 2],
            ['Maîtrise de l’orthographe lexicale', 1],
            ['Choix des formes', 6],
            ['Degré d’élaboration des phrases', 3],
          ],
        },
      ],
    },
    po: {
      prep: '30 min',
      dur: '20 min',
      tasks: [
        {
          t: 'Exposé à partir d’un document',
          d: 'Document : « Les réseaux sociaux rendent-ils la démocratie plus vivante ? » قدّم إشكالية وخطة ورأياً مدعوماً بأمثلة.',
          model: 'Le document pose la question du rôle des réseaux sociaux dans la vie démocratique. D’un côté, ils donnent la parole à tous et facilitent la mobilisation citoyenne ; de l’autre, ils favorisent la désinformation et l’enfermement dans des bulles. Je pense qu’ils peuvent enrichir le débat, à condition d’apprendre aux citoyens à vérifier leurs sources.',
        },
        { t: 'Débat avec l’examinateur', d: 'دافع عن رأيك أمام اعتراضات الممتحن.', model: 'Je comprends votre objection, mais des exemples récents montrent que des mouvements citoyens ont pu naître grâce à ces plateformes. Cela dit, je reconnais que leur régulation reste indispensable.' },
      ],
      grid: [
        ['Présenter une problématique', 3],
        ['Défendre un point de vue argumenté', 4],
        ['Débattre, réagir aux objections', 5],
        ['Lexique (étendue et maîtrise)', 4],
        ['Morphosyntaxe', 5],
        ['Phonétique', 4],
      ],
    },
  },

  {
    id: 'c1-s1',
    lv: 'C1',
    title: 'DALF C1 — Sujet d’entraînement (format simplifié)',
    total: '4 h (épreuves collectives) + 30 min (oral)',
    co: {
      dur: '40 min',
      ex: [
        {
          c: 'Document 1 — Extrait de conférence — Écoutez le document (deux écoutes) puis répondez.',
          a: 'Mesdames et messieurs, je voudrais aujourd’hui interroger une évidence : celle selon laquelle la croissance économique serait la condition nécessaire du bien-être. Les travaux menés depuis une trentaine d’années montrent que, passé un certain niveau de revenu, la satisfaction déclarée par les individus progresse de moins en moins. Ce constat ne signifie pas que la richesse soit inutile – elle finance les hôpitaux, l’école, la recherche –, mais qu’elle ne suffit pas. D’où l’émergence d’indicateurs alternatifs, qui intègrent la santé, l’éducation, la qualité de l’environnement ou encore le lien social. Encore faut-il que ces indicateurs pèsent réellement dans les décisions publiques, ce qui, pour l’heure, demeure l’exception.',
          q: [
            { t: 'mc', q: 'L’orateur remet en cause…', o: ['l’utilité de l’école', 'le lien automatique entre croissance et bien-être', 'la recherche scientifique'], a: 1, p: 2 },
            { t: 'mc', q: 'Au-delà d’un certain revenu, la satisfaction…', o: ['progresse de moins en moins', 'diminue fortement', 'ne change jamais'], a: 0, p: 2 },
            { t: 'vf', q: 'L’orateur juge la richesse inutile.', a: false, j: ['ne signifie pas que la richesse soit inutile'], p: 2.5 },
            { t: 'sa', q: 'Citez une dimension prise en compte par les indicateurs alternatifs.', acc: ['sante', 'education', 'environnement', 'lien social', 'qualite de l environnement'], p: 2 },
            { t: 'mc', q: 'La conclusion de l’orateur :', o: ['ces indicateurs orientent déjà les politiques', 'leur influence reste l’exception', 'il faut les abandonner'], a: 1, p: 2 },
          ],
        },
        {
          c: 'Document 2 — Brèves radiophoniques — Écoutez le document une seule fois puis répondez.',
          a: 'Première information : la ville de Lyon expérimente la semaine de quatre jours pour ses agents municipaux volontaires ; un premier bilan sera publié en juin. Deuxième information : une étude européenne révèle que les jeunes lisent davantage de livres qu’il y a dix ans, notamment grâce aux recommandations partagées en ligne. Troisième information : la Bretagne lance un plan de restauration de ses zones humides, essentielles pour la biodiversité et la prévention des inondations.',
          q: [
            { t: 'mc', q: 'Lyon expérimente…', o: ['la semaine de quatre jours', 'les transports gratuits', 'le vote électronique'], a: 0, p: 1.5 },
            { t: 'mc', q: 'Pourquoi les jeunes lisent-ils davantage ?', o: ['grâce aux recommandations en ligne', 'à cause d’un confinement', 'grâce à des livres gratuits'], a: 0, p: 1.5 },
            { t: 'sa', q: 'Citez un rôle des zones humides.', acc: ['biodiversite', 'prevention des inondations', 'inondations'], p: 1.5 },
          ],
        },
      ],
    },
    ce: {
      dur: '50 min',
      ex: [
        {
          c: 'Lisez le texte puis répondez aux questions.',
          d: 'Éloge de la lenteur. Notre époque célèbre la vitesse : livraison en une heure, réponses instantanées, formations « accélérées ». Pourtant, nombre de pratiques essentielles résistent à cette logique. On n’apprend pas une langue en un week-end, pas plus qu’on ne construit une amitié par messages interposés. Le philosophe ne prône pas pour autant un retour nostalgique au passé : il s’agit plutôt de redonner à chaque activité son tempo propre. Certaines tâches gagnent à être automatisées ; d’autres perdent leur sens dès qu’on les presse. Encore faut-il disposer de la liberté de choisir son rythme – privilège inégalement réparti, tant les contraintes professionnelles et économiques pèsent différemment selon les situations.',
          q: [
            { t: 'mc', q: 'La thèse principale du texte :', o: ['il faut refuser toute technologie', 'chaque activité a son rythme propre', 'la vitesse est toujours positive'], a: 1, p: 2.5 },
            { t: 'mc', q: 'L’exemple de la langue illustre…', o: ['l’efficacité des méthodes rapides', 'les apprentissages qui exigent du temps', 'l’inutilité des langues'], a: 1, p: 2 },
            { t: 'vf', q: 'L’auteur souhaite revenir au mode de vie d’autrefois.', a: false, j: ['ne prone pas pour autant un retour nostalgique'], p: 3 },
            { t: 'sa', q: 'Que faut-il, selon l’auteur, pour choisir son rythme ?', acc: ['la liberte', 'de la liberte', 'disposer de la liberte'], p: 2.5 },
            { t: 'mc', q: 'La dernière phrase introduit…', o: ['une limite sociale', 'une conclusion optimiste', 'un exemple personnel'], a: 0, p: 2.5 },
            { t: 'mc', q: '« prône » signifie…', o: ['recommande', 'critique', 'ignore'], a: 0, p: 2 },
          ],
        },
      ],
    },
    pe: {
      dur: '2 h 30',
      tasks: [
        {
          c: 'Synthèse — À partir des deux documents de ce sujet (la conférence sur le bien-être et le texte « Éloge de la lenteur »), rédigez une synthèse d’environ 220 mots, sans donner votre avis.',
          min: 200,
          max: 240,
          p: 12.5,
          grid: [
            ['Respect de la consigne (longueur, neutralité)', 2],
            ['Compréhension et restitution des idées', 3],
            ['Organisation du texte (plan, logique)', 2.5],
            ['Reformulation', 2],
            ['Correction de la langue', 3],
          ],
        },
        {
          c: 'Essai argumenté — « Faut-il ralentir pour mieux vivre ? » Vous rédigez un article argumenté pour un magazine (250 mots minimum).',
          min: 250,
          max: 320,
          p: 12.5,
          grid: [
            ['Respect de la consigne', 1.5],
            ['Argumentation et exemples', 3.5],
            ['Cohérence et cohésion', 2.5],
            ['Étendue et maîtrise du lexique', 2.5],
            ['Correction grammaticale', 2.5],
          ],
        },
      ],
    },
    po: {
      prep: '1 h',
      dur: '30 min',
      tasks: [
        {
          t: 'Exposé',
          d: 'À partir de documents sur le travail à distance, présentez un exposé structuré (problématique, plan, conclusion). قدّم عرضاً منظماً من 8 إلى 10 دقائق.',
          model: 'Le travail à distance, longtemps marginal, s’est imposé comme une norme pour de nombreux métiers. Nous verrons d’abord en quoi il transforme le rapport au temps et à l’espace, puis quelles nouvelles inégalités il fait naître, avant de proposer des pistes pour un équilibre durable.',
        },
        { t: 'Débat', d: 'ناقش الممتحن ودافع عن موقفك بدقة ومرونة.', model: 'Je vous rejoins sur ce point ; néanmoins, il me semble réducteur d’affirmer que le télétravail isole systématiquement les salariés : tout dépend de l’organisation collective mise en place.' },
      ],
      grid: [
        ['Exposé : problématique et plan', 5],
        ['Exposé : développement argumenté', 5],
        ['Débat : réactivité et argumentation', 5],
        ['Lexique', 3.5],
        ['Morphosyntaxe', 3.5],
        ['Phonétique et fluidité', 3],
      ],
    },
  },
];

// ---------- مولّد النماذج العشوائية ----------
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// يبني امتحاناً جديداً من بنك التمارين لكل نماذج المستوى: الاستماع والقراءة من نماذج مختلفة، والكتابة والمحادثة من نموذج عشوائي
export function buildMix(pool: DExam[], lv: string, seed: number): DExam | null {
  const same = pool.filter(e => e.lv === lv);
  if (same.length < 2) return null;
  const r = rng(seed);
  const pick = <T,>(arr: T[], n: number) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, n);
  };
  const base = same[Math.floor(r() * same.length)];
  const coN = Math.max(...same.map(e => e.co.ex.length));
  const ceN = Math.max(...same.map(e => e.ce.ex.length));
  const prod = same[Math.floor(r() * same.length)];
  return {
    id: 'mix-' + lv,
    lv,
    title: 'DELF ' + lv + ' — Nouveau sujet n° ' + (seed % 900 + 100),
    total: base.total,
    co: { dur: base.co.dur, ex: pick(same.flatMap(e => e.co.ex), coN) },
    ce: { dur: base.ce.dur, ex: pick(same.flatMap(e => e.ce.ex), ceN) },
    pe: prod.pe,
    po: prod.po,
  };
}
