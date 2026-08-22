import { useState } from 'react';
import { initialExpenses } from '@/src/data/mocks/mockNoteDeFrais';
import type { Expense } from '@/src/data/mocks/mockNoteDeFrais';
import type { ConsoleResponse } from '../playground/ResponseConsole';

type UpdateExpenseData = {
  expenseId: string;
  libelle: string;
  montant: string;
  categorie: string;
  statut: Expense['statut'];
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
    const id = Number(expenseId);

    const expense = expenses.find(
      (item) => item.id === id
    );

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

    if (
      !libelle.trim() ||
      !montant.trim() ||
      !categorie.trim()
    ) {
      return {
        status: 400,
        time: '8ms',
        message: 'Tous les champs sont obligatoires.',
        content: {
          error: 'Bad Request',
        },
      };
    }

    const parsedMontant = Number(montant);

    if (Number.isNaN(parsedMontant)) {
      return {
        status: 400,
        time: '8ms',
        message: 'Le montant doit être un nombre valide.',
        content: {
          error: 'Bad Request',
        },
      };
    }

    const updatedExpense: Expense = {
      ...expense,
      libelle,
      montant: parsedMontant,
      categorie,
      statut,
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