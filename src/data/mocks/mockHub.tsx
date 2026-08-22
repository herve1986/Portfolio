export type Application = {
  id: number;
  nom: string;
  categorie: string;
  description?: string;
};

export const initialApplications: Application[] = [
  {
    id: 1,
    nom: 'Hermes',
    categorie: 'Communication',
    description: 'Envois de messages en interne aux agents',
  },
  {
    id: 2,
    nom: 'Midas',
    categorie: 'Comptabilité',
    description: 'Gestion du budget pour chaque département',
  },
];