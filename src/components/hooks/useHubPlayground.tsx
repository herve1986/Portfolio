import { useState } from 'react';
import { initialApplications } from '@/src/data/mocks/mockHub';
import type { Application } from '@/src/data/mocks/mockHub';
import type { ConsoleResponse } from '../playground/ResponseConsole';

export const useHubPlayground = () => {
  const [applications, setApplications] =
    useState<Application[]>(initialApplications);

  const createApplication = (
    nom: string,
    categorie: string
  ): ConsoleResponse => {
    // Vérification du type des paramètres
    if (typeof nom !== 'string' || typeof categorie !== 'string') {
      return {
        status: 400,
        time: '8ms',
        message: 'Format de requête invalide.',
        content: {
          error: 'Bad Request',
        },
      };
    }

    const cleanNom = nom.trim();
    const cleanCategorie = categorie.trim();

    // Validation des champs
    const errors: Record<string, string> = {};

    if (!cleanNom) {
      errors.nom = 'Le champ nom est obligatoire.';
    }

    if (!cleanCategorie) {
      errors.categorie = 'Le champ catégorie est obligatoire.';
    }

    if (cleanNom && cleanNom.length < 3) {
      errors.nom = 'Le nom doit contenir au moins 3 caractères.';
    }

    if (cleanCategorie && cleanCategorie.length < 3) {
      errors.categorie =
        'La catégorie doit contenir au moins 3 caractères.';
    }

    // Si une ou plusieurs erreurs de validation sont présentes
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

    // Vérification d'un éventuel doublon
    const applicationAlreadyExists = applications.some(
      (app) =>
        app.nom.trim().toLowerCase() === cleanNom.toLowerCase()
    );

    if (applicationAlreadyExists) {
      return {
        status: 409,
        time: '10ms',
        message: 'Une application avec ce nom existe déjà.',
        content: {
          error: 'Conflict',
          errors: {
            nom: 'Ce nom est déjà utilisé.',
          },
        },
      };
    }

    // Création du nouvel ID
    const newId =
      applications.length > 0
        ? Math.max(...applications.map((app) => app.id)) + 1
        : 1;

    const newApplication: Application = {
      id: newId,
      nom: cleanNom,
      categorie: cleanCategorie,
    };

    setApplications((current) => [
      ...current,
      newApplication,
    ]);

    return {
      status: 201,
      time: '36ms',
      message: 'Application créée avec succès.',
      content: newApplication,
    };
  };

  const getApplicationById = (
    applicationId: string
  ): ConsoleResponse => {
    // ID vide
    if (!applicationId.trim()) {
      return {
        status: 400,
        time: '8ms',
        message: "L'identifiant de l'application est obligatoire.",
        content: {
          error: 'Bad Request',
        },
      };
    }

    const id = Number(applicationId);

    // ID invalide
    if (!Number.isInteger(id) || id <= 0) {
      return {
        status: 400,
        time: '8ms',
        message: "L'identifiant de l'application est invalide.",
        content: {
          error: 'Bad Request',
          applicationId,
        },
      };
    }

    const application = applications.find(
      (app) => app.id === id
    );

    // ID valide, mais ressource inexistante
    if (!application) {
      return {
        status: 404,
        time: '12ms',
        message: 'Application introuvable.',
        content: {
          error: 'Not Found',
          applicationId: id,
        },
      };
    }

    return {
      status: 200,
      time: '18ms',
      message: 'Application récupérée avec succès.',
      content: application,
    };
  };

  return {
    applications,
    createApplication,
    getApplicationById,
  };
};