import { useState } from 'react';
import { initialApplications } from '@/src/data/mocks/mockHub';
import type { Application } from '@/src/data/mocks/mockHub';
import type { ConsoleResponse } from '../playground/ResponseConsole';
import { useLanguage } from '../../context/LanguageContext';

export const useHubPlayground = () => {
  const { t } = useLanguage();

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
        message: t.hubPlayground.invalidRequestFormat,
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
      errors.nom = t.hubPlayground.nameRequired;
    }

    if (!cleanCategorie) {
      errors.categorie = t.hubPlayground.categoryRequired;
    }

    if (cleanNom && cleanNom.length < 3) {
      errors.nom = t.hubPlayground.nameMinLength;
    }

    if (cleanCategorie && cleanCategorie.length < 3) {
      errors.categorie = t.hubPlayground.categoryMinLength;
    }

    // Si une ou plusieurs erreurs de validation sont présentes
    if (Object.keys(errors).length > 0) {
      return {
        status: 422,
        time: '8ms',
        message: t.hubPlayground.invalidData,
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
        message: t.hubPlayground.duplicateApplication,
        content: {
          error: 'Conflict',
          errors: {
            nom: t.hubPlayground.duplicateName,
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
      message: t.hubPlayground.createSuccess,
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
        message: t.hubPlayground.idRequired,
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
        message: t.hubPlayground.idInvalid,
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
        message: t.hubPlayground.notFound,
        content: {
          error: 'Not Found',
          applicationId: id,
        },
      };
    }

    return {
      status: 200,
      time: '18ms',
      message: t.hubPlayground.fetchSuccess,
      content: application,
    };
  };

  return {
    applications,
    createApplication,
    getApplicationById,
  };
};