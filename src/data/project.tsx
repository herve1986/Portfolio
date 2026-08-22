import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    num: '001',
    title: 'Hub',
    subtitle: "PORTAIL D'ENTREPRISE — 2026",
    description:
      "Portail d'entreprise pour la gestion des applications.",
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
          label: 'Ajouter une nouvelle application',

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

          response: {
            status: 201,
            time: '36ms',
            message: 'Application créée avec succès.',
            content: {
              id: 12,
              nom: 'Hermes',
              description:
                'Envois de messages en interne aux agents',
              categorie: 'Communication',
            },
          },
        },

        {
          method: 'GET',
          path: '/api/hub/{applicationId}',
          label: 'Récupérer une application par son id',

          response: {
            status: 200,
            time: '18ms',
            message: 'Application récupérée avec succès.',
            content: {
              id: 12,
              nom: 'Hermes',
              description:
                'Envois de messages en interne aux agents',
              categorie: 'Communication',
            },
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
    title: 'Note de frais',
    subtitle:
      'APPLICATION DE GESTION DES NOTES DE FRAIS — 2026',
    seed: 2,
    description:
      'Application de gestion des notes de frais pour les déplacements professionnels.',
    tech: ['C#', 'REACT', 'SQL SERVER'],

    images: [
      'images/NoteDeFrais1.png',
      'images/NoteDeFrais2.png',
      'images/NoteDeFrais3.png',
      'images/NoteDeFrais4.png',
      'images/NoteDeFrais5.png',
    ],
  },

  {
    num: '003',
    title: 'Warhammer Proxy Tactical',
    subtitle:
      "APPLICATION DE GESTION DES FICHIERS D'IMPRESSION 3D — 2026",
    seed: 3,
    description:
      "Application de gestion des fichiers d'impression 3D pour les figurines des jeux Warhammer.",
    tech: ['C#', 'REACT', 'DOCKER', 'POSTGRESQL'],

    images: [
      'images/ProxyTactical1.png',
      'images/ProxyTactical2.png',
      'images/ProxyTactical3.png',
    ],
  },
];