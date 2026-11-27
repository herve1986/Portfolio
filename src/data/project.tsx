import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    num: '001',

    title: {
      fr: 'Hub',
      en: 'Hub',
    },

    subtitle: {
      fr: "PORTAIL D'ENTREPRISE — 2026",
      en: 'COMPANY PORTAL — 2026',
    },

    description: {
      fr: "Portail d'entreprise pour la gestion des applications.",
      en: 'Company portal for application management.',
    },

    tech: ['C#', 'REACT', 'SQL SERVER'],

    images: [
      'images/Hub1.png',
      'images/Hub2.png',
      'images/Hub3.png',
      'images/Hub4.png',
    ],

    playground: {
      endpoints: [
        {
          method: 'POST',
          path: '/api/hub/applications',
          label: {
            fr: 'Ajouter une nouvelle application',
            en: 'Add a new application',
          },
          body: [
            {
              name: 'nom',
              type: 'string',
              required: true,
            },
            {
              name: 'categorie',
              type: 'string',
              required: true,
            },
          ],
        },
        {
          method: 'GET',
          path: '/api/hub/{applicationId}',
          label: {
            fr: 'Récupérer une application par son id',
            en: 'Retrieve an application by its ID',
          },
        },
      ],

      schema: [
        {
          name: 'APPLICATIONS',
          fields: [
            {
              name: 'id',
              type: 'int',
              primary: true,
            },
            {
              name: 'nom',
              type: 'varchar',
            },
            {
              name: 'description',
              type: 'varchar',
            },
            {
              name: 'categorie',
              type: 'varchar',
            },
          ],
        },
      ],
    },
  },

  {
    num: '002',

    title: {
      fr: 'Note de frais',
      en: 'Expense Report',
    },

    subtitle: {
      fr: 'APPLICATION DE GESTION DES NOTES DE FRAIS — 2026',
      en: 'EXPENSE REPORT MANAGEMENT APPLICATION — 2026',
    },

    seed: 2,

    description: {
      fr: 'Application de gestion des notes de frais pour les déplacements professionnels.',
      en: 'Expense report management application for business travel.',
    },

    tech: ['C#', 'REACT', 'SQL SERVER'],

    images: [
      'images/NoteDeFrais1.png',
      'images/NoteDeFrais2.png',
      'images/NoteDeFrais3.png',
      'images/NoteDeFrais4.png',
      'images/NoteDeFrais5.png',
    ],

    playground: {
      endpoints: [
        {
          method: 'GET',
          path: '/api/expenses',
          label: {
            fr: 'Récupérer les notes de frais',
            en: 'Retrieve expense reports',
          },
        },
        {
          method: 'PUT',
          path: '/api/expenses/{expenseId}',
          label: {
            fr: 'Mettre à jour une note de frais',
            en: 'Update an expense report',
          },
          body: [
            {
              name: 'libelle',
              type: 'string',
              required: true,
            },
            {
              name: 'montant',
              type: 'number',
              required: true,
            },
            {
              name: 'categorie',
              type: 'enum',
              required: true,
            },
            {
              name: 'statut',
              type: 'enum',
              required: true,
            },
          ],
        },
      ],

      schema: [
        {
          name: 'NOTES_DE_FRAIS',
          fields: [
            {
              name: 'id',
              type: 'int',
              primary: true,
            },
            {
              name: 'libelle',
              type: 'varchar',
            },
            {
              name: 'montant',
              type: 'decimal',
            },
            {
              name: 'categorie',
              type: 'enum',
            },
            {
              name: 'statut',
              type: 'enum',
            },
          ],
        },
      ],
    },
  },

  {
    num: '003',

    title: {
      fr: 'Bumblebees',
      en: 'Bumblebees',
    },

    subtitle: {
      fr: "Site vitrine pour un groupe de rock — 2026",
      en: 'Showcase website for a rock band — 2026',
    },

    seed: 3,

    description: {
      fr: "Site vitrine présentant un groupe de rock, son univers musical, ses actualités et ses prochaines dates de concert.",
      en: 'A showcase website featuring a rock band, its musical style, the latest news and upcoming concert dates.',
    },

    tech: ['Python', 'FastAPI', 'React', 'SqlLite'],

    images: [
      'images/Bumblebees01.png',
      'images/Bumblebees02.png',
      'images/Bumblebees03.png',
    ],

    playground: {
      endpoints: [
        {
          method: 'GET',
          path: '/groups/',
          label: {
            fr: 'Récupérer les groupes musicaux',
            en: 'Retrieve music groups',
          },
        },
        {
          method: 'GET',
          path: '/concerts/',
          label: {
            fr: 'Récupérer les concerts',
            en: 'Retrieve concerts',
          },
        },
      ],

      schema: [
        {
          name: 'GROUPS',
          fields: [
            {
              name: 'id',
              type: 'int',
              primary: true,
            },
            {
              name: 'name',
              type: 'varchar',
            },
          ],
        },
        {
          name: 'MUSICS',
          fields: [
            {
              name: 'id',
              type: 'int',
              primary: true,
            },
            {
              name: 'title',
              type: 'varchar',
            },
            {
              name: 'group_id',
              type: 'int',
            },
          ],
        },
      ],

      relations: [
        {
          fromTable: 'GROUPS',
          fromField: 'id',
          toTable: 'MUSICS',
          toField: 'group_id',
          type: 'one-to-many',
        },
      ],
    },
  },

  {
    num: '004',

    title: {
      fr: 'Warhammer Proxy Tactical',
      en: 'Warhammer Proxy Tactical',
    },

    subtitle: {
      fr: "APPLICATION DE GESTION DES FICHIERS D'IMPRESSION 3D — 2026",
      en: '3D PRINTING FILE MANAGEMENT APPLICATION — 2026',
    },

    seed: 4,

    description: {
      fr: "Application de gestion des fichiers d'impression 3D pour les figurines des jeux Warhammer.",
      en: '3D printing file management application for Warhammer miniatures.',
    },

    tech: ['C#', 'REACT', 'DOCKER', 'POSTGRESQL'],

    images: [
      'images/ProxyTactical1.png',
      'images/ProxyTactical2.png',
      'images/ProxyTactical3.png',
    ],

    playground: {
      endpoints: [
        {
          method: 'GET',
          path: '/api/Armies',
          label: {
            fr: 'Récupérer les armées de 40k',
            en: 'Retrieve 40k armies',
          },
        },
        {
          method: 'GET',
          path: '/api/Universes',
          label: {
            fr: 'Récupérer les univers de jeux Warhammer',
            en: 'Retrieve Warhammer game universes',
          },
        },
      ],

      schema: [
        {
          name: 'UNIVERSES',
          fields: [
            {
              name: 'universeId',
              type: 'uuid',
              primary: true,
            },
            {
              name: 'universeName',
              type: 'varchar',
            },
          ],
        },
        {
          name: 'ARMIES',
          fields: [
            {
              name: 'armyId',
              type: 'uuid',
              primary: true,
            },
            {
              name: 'name',
              type: 'varchar',
            },
            {
              name: 'description',
              type: 'varchar',
            },
            {
              name: 'faction',
              type: 'int',
            },
            {
              name: 'universeId',
              type: 'uuid',
            },
          ],
        },
      ],

      relations: [
        {
          fromTable: 'UNIVERSES',
          fromField: 'universeId',
          toTable: 'ARMIES',
          toField: 'universeId',
          type: 'one-to-many',
        },
      ],
    },
  },
];