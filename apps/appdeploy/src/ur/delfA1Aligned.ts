// Documents DELF A1 rédigés séparément et reliés explicitement aux indices de questions.
// Un enregistrement par examen contient les quatre documents d'écoute dans l'ordre annoncé.
export type A1AlignedDoc = { text: string; questionIndexes: number[] };
export type A1AlignedMock = { listeningAudio: string; listening: A1AlignedDoc[]; reading: A1AlignedDoc[] };
export const DELF_A1_ALIGNED: A1AlignedMock[] = [
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/ca64f388-fce6-4886-8daa-7dc5fa4fe002.mp3",
    "listening": [
      {
        "text": "Bonjour, je m'appelle Claire. J'ai vingt-deux ans.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "J'habite à Lyon.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Je travaille dans un café.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le samedi, je fais du sport avec mon frère.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Salut Paul ! Je m'appelle Lina. Je suis étudiante et j'habite à Lille avec ma sœur.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "J'aime le cinéma et la musique.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Je parle arabe et un peu français.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Dimanche, nous allons au parc à quinze heures. Tu viens ?",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/5b718618-7d06-470d-80b2-39bd932fc348.mp3",
    "listening": [
      {
        "text": "Dans ma famille, nous sommes quatre. Ma sœur s'appelle Julie.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Julie a dix-huit ans.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Mon père est médecin.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le dimanche, nous déjeunons ensemble.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Bonjour Emma, je t'invite chez moi samedi pour mon anniversaire.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "La fête commence à dix-huit heures.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Nous allons manger une pizza.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Tu peux venir en bus numéro cinq.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/976283ec-8e58-4477-8b3b-94dd10989749.mp3",
    "listening": [
      {
        "text": "Je me lève à sept heures. Je prends le petit-déjeuner à sept heures et demie.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Je vais au travail en bus.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Je termine à seize heures.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le soir, je regarde un film.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Le musée est fermé le lundi. Il ouvre à dix heures du mardi au dimanche.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Le billet adulte coûte huit euros.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Le tarif étudiant est de cinq euros.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Les photos sont interdites dans les salles.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/81387445-93ca-451f-af2c-4a0376010c08.mp3",
    "listening": [
      {
        "text": "Mon appartement est au troisième étage. Il y a deux chambres.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Il y a une salle de bains.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Mon appartement est près de la gare.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le supermarché est en face de chez moi.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Pour aller à la bibliothèque, prenez la rue de la République, puis tournez à gauche au feu.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "La bibliothèque est à côté de la pharmacie.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Elle est en face de la mairie.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "La bibliothèque ferme à dix-neuf heures.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/cff5e155-0e75-4a60-b9a1-a6f8d9a8c405.mp3",
    "listening": [
      {
        "text": "Je cherche une veste bleue.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Je fais du 38.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "La veste coûte cinquante euros.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Je paie par carte.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Chez Mode, les chaussures sont en promotion lundi et mardi. La réduction est de vingt pour cent.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Les sacs coûtent quinze euros mercredi.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Le magasin est fermé jeudi.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Vendredi, le magasin ferme à vingt et une heures.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/37bde9c6-0863-4ea9-844b-0866973f2a73.mp3",
    "listening": [
      {
        "text": "Au restaurant, je voudrais du poulet avec des pommes de terre.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Comme boisson, je prends un jus d'orange.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Pour le dessert, je choisis une glace au chocolat.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "L'addition est de vingt-six euros.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "La boulangerie Chez Marie ouvre à six heures trente. Elle vend du pain, des croissants et des gâteaux.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Le sandwich au jambon coûte quatre euros.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Le dimanche, la boulangerie ferme à midi.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Vous pouvez commander un gâteau par téléphone.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/524a1008-5950-44f5-a142-6d4ed158a2a7.mp3",
    "listening": [
      {
        "text": "Je voudrais un rendez-vous avec le docteur Martin, mardi.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Le rendez-vous est à dix heures quinze.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "J'ai mal à la tête depuis hier.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Arrivez dix minutes avant.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "La pharmacie de garde se trouve au vingt-cinq rue de la Gare. Aujourd'hui, elle est ouverte de neuf heures à vingt heures.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "La pharmacie ferme à vingt heures.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "En cas d'urgence pendant la nuit, téléphonez au quinze.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Pour les médicaments, apportez votre ordonnance et votre carte Vitale.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/7a13c9d0-91da-4aab-a9a6-84d49bf94e42.mp3",
    "listening": [
      {
        "text": "Samedi, il fait beau et il fait vingt degrés.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Nous allons au lac.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Dimanche, il pleut et il fait froid.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le pique-nique commence à midi.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Le club propose du yoga le lundi et le jeudi à dix-huit heures. Une séance coûte dix euros.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "La natation a lieu le mercredi à dix-sept heures.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Le tennis coûte douze euros.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Inscrivez-vous avant le trente septembre.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/0f85fa08-56bf-481e-a5c7-7e95420e0fbc.mp3",
    "listening": [
      {
        "text": "Le train pour Marseille part à neuf heures vingt.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Il part de la voie quatre.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Il arrive à onze heures cinquante.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le billet coûte trente-deux euros.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "À l'hôtel du Parc, une chambre simple coûte soixante-cinq euros la nuit. Le petit-déjeuner est inclus.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "L'arrivée des clients est possible à partir de quatorze heures.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Il faut libérer la chambre avant onze heures.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Le parking est gratuit.",
        "questionIndexes": [
          4
        ]
      }
    ]
  },
  {
    "listeningAudio": "https://storage.googleapis.com/adm--audio-playback--7d--public/mcp-preview/61594894-407b-43ee-9d25-47ac03ec63de.mp3",
    "listening": [
      {
        "text": "Je suis serveur dans un restaurant près de la place centrale.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "Je commence à onze heures.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Je termine à vingt heures.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Je suis libre le mardi.",
        "questionIndexes": [
          4
        ]
      }
    ],
    "reading": [
      {
        "text": "Bonjour ! Je m'appelle Amélie, j'ai vingt-cinq ans. Je cherche un correspondant pour pratiquer le français.",
        "questionIndexes": [
          0,
          1
        ]
      },
      {
        "text": "J'habite à Toulouse.",
        "questionIndexes": [
          2
        ]
      },
      {
        "text": "Je travaille dans une bibliothèque.",
        "questionIndexes": [
          3
        ]
      },
      {
        "text": "Je voudrais apprendre l'arabe.",
        "questionIndexes": [
          4
        ]
      }
    ]
  }
];
