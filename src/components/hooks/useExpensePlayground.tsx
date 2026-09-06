import { useState } from 'react';
import { initialExpenses } from '@/src/data/mocks/mockNoteDeFrais';
import type { Expense } from '@/src/data/mocks/mockNoteDeFrais';
import type { ConsoleResponse } from '../playground/ResponseConsole';
import { useLanguage } from '../../context/LanguageContext';

type UpdateExpenseData = {
  expenseId: string;
  libelle: string;
  montant: string;
  categorie: string;
  statut: string;
};

export const useExpensePlayground = () => {
  const { t } = useLanguage();

  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const getExpenses = (): ConsoleResponse => {
    return {
      status: 200,
      time: '21ms',
      message: t.expensePlayground.fetchSuccess,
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
        message: t.expensePlayground.idRequired,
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
        message: t.expensePlayground.idInvalid,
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
        message: t.expensePlayground.notFound,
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
      errors.libelle = t.expensePlayground.labelRequired;
    } else if (cleanLibelle.length < 3) {
      errors.libelle = t.expensePlayground.labelMinLength;
    }

    // Validation de la catégorie
    if (!cleanCategorie) {
      errors.categorie = t.expensePlayground.categoryRequired;
    } else if (cleanCategorie.length < 3) {
      errors.categorie = t.expensePlayground.categoryMinLength;
    }

    // Validation du montant
    if (!cleanMontant) {
      errors.montant = t.expensePlayground.amountRequired;
    }

    const parsedMontant = Number(cleanMontant);

    if (
      cleanMontant &&
      (!Number.isFinite(parsedMontant) || parsedMontant <= 0)
    ) {
      errors.montant = t.expensePlayground.amountInvalid;
    }

    // Validation du statut
    if (!cleanStatut) {
      errors.statut = t.expensePlayground.statusRequired;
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
      errors.statut = t.expensePlayground.statusInvalid;
    }

    // Erreurs de validation
    if (Object.keys(errors).length > 0) {
      return {
        status: 422,
        time: '8ms',
        message: t.expensePlayground.invalidData,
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
      message: t.expensePlayground.updateSuccess,
      content: updatedExpense,
    };
  };

  return {
    expenses,
    getExpenses,
    updateExpense,
  };
};