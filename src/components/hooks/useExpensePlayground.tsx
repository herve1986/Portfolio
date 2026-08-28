import { useState } from 'react';
import { initialExpenses } from '@/src/data/mocks/mockNoteDeFrais';
import type { Expense } from '@/src/data/mocks/mockNoteDeFrais';
import type { ConsoleResponse } from '../playground/ResponseConsole';

type UpdateExpenseData = {
  expenseId: string;
  libelle: string;
  montant: string;
  categorie: string;
  statut: string;
};

export const useExpensePlayground = () => {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const getExpenses = (): ConsoleResponse => {
    return {
      status: 200,
      time: '21ms',
      message: 'Notes de frais récupérées avec succès.',
      content: {
        count: expenses.length,
        expenses,
      },
    };
  };

  const updateExpense = ({
    expenseId,
    libelle,
    montant,
    categorie,
    statut,
  }: UpdateExpenseData): ConsoleResponse => {
    // Vérification de l'identifiant
    if (!expenseId.trim()) {
      return {
        status: 400,
        time: '8ms',
        message: "L'identifiant de la note de frais est obligatoire.",
        content: {
          error: 'Bad Request',
        },
      };
    }

    const id = Number(expenseId);

    // ID invalide
    if (!Number.isInteger(id) || id <= 0) {
      return {
        status: 400,
        time: '8ms',
        message: "L'identifiant de la note de frais est invalide.",
        content: {
          error: 'Bad Request',
          expenseId,
        },
      };
    }

    // Recherche de la note de frais
    const expense = expenses.find((item) => item.id === id);

    // ID valide mais note de frais inexistante
    if (!expense) {
      return {
        status: 404,
        time: '11ms',
        message: 'Note de frais introuvable.',
        content: {
          error: 'Not Found',
          expenseId: id,
        },
      };
    }

    // Nettoyage des valeurs
    const cleanLibelle = libelle.trim();
    const cleanMontant = montant.trim();
    const cleanCategorie = categorie.trim();
    const cleanStatut = statut.trim();

    const errors: Record<string, string> = {};

    // Validation du libellé
    if (!cleanLibelle) {
      errors.libelle = 'Le champ libellé est obligatoire.';
    } else if (cleanLibelle.length < 3) {
      errors.libelle =
        'Le libellé doit contenir au moins 3 caractères.';
    }

    // Validation de la catégorie
    if (!cleanCategorie) {
      errors.categorie = 'Le champ catégorie est obligatoire.';
    } else if (cleanCategorie.length < 3) {
      errors.categorie =
        'La catégorie doit contenir au moins 3 caractères.';
    }

    // Validation du montant
    if (!cleanMontant) {
      errors.montant = 'Le champ montant est obligatoire.';
    }

    const parsedMontant = Number(cleanMontant);

    if (
      cleanMontant &&
      (!Number.isFinite(parsedMontant) || parsedMontant <= 0)
    ) {
      errors.montant =
        'Le montant doit être un nombre strictement supérieur à 0.';
    }

    // Validation du statut
    if (!cleanStatut) {
      errors.statut = 'Le statut est obligatoire.';
    }

    // Vérification des valeurs possibles du statut
    const allowedStatuts: Expense['statut'][] = [
      'En attente',
      'Validée',
      'Refusée',
    ];

    if (
      cleanStatut &&
      !allowedStatuts.includes(cleanStatut as Expense['statut'])
    ) {
      errors.statut = 'Le statut est invalide.';
    }

    // Erreurs de validation
    if (Object.keys(errors).length > 0) {
      return {
        status: 422,
        time: '8ms',
        message: 'Les données envoyées sont invalides.',
        content: {
          error: 'Unprocessable Content',
          errors,
        },
      };
    }

    // Mise à jour
    const updatedExpense: Expense = {
      ...expense,
      libelle: cleanLibelle,
      montant: parsedMontant,
      categorie: cleanCategorie,
      statut: cleanStatut as Expense['statut'],
    };

    setExpenses((current) =>
      current.map((item) =>
        item.id === id ? updatedExpense : item
      )
    );

    return {
      status: 200,
      time: '27ms',
      message: 'Note de frais mise à jour avec succès.',
      content: updatedExpense,
    };
  };

  return {
    expenses,
    getExpenses,
    updateExpense,
  };
};