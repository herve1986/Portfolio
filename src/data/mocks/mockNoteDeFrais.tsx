export type Expense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: string;
  statut: 'En attente' | 'Validée' | 'Refusée';
};

export const initialExpenses: Expense[] = [
  {
    id: 1,
    libelle: 'Déplacement client Bruxelles',
    montant: 48.5,
    categorie: 'Transport',
    statut: 'En attente',
  },
  {
    id: 2,
    libelle: 'Repas équipe',
    montant: 72.9,
    categorie: 'Restauration',
    statut: 'En attente',
  },
];