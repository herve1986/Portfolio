import { useState } from 'react';
import { initialApplications } from '@/src/data/mocks/mockHub';
import type { Application } from '@/src/data/mocks/mockHub';
import type { ConsoleResponse } from '../playground/ResponseConsole';

export const useHubPlayground = () => {
  const [applications, setApplications] = useState<Application[]>(initialApplications);

  const createApplication = (
    nom: string,
    categorie: string
  ): ConsoleResponse => {
    if (!nom.trim() || !categorie.trim()) {
      return {
        status: 400,
        time: '8ms',
        message: 'Les champs nom et catégorie sont obligatoires.',
        content: {
          error: 'Bad Request',
        },
      };
    }

    const newApplication: Application = {
      id:
        applications.length > 0
          ? Math.max(...applications.map((app) => app.id)) + 1
          : 1,
      nom,
      categorie,
    };

    setApplications((current) => [...current, newApplication]);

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
    const id = Number(applicationId);

    const application = applications.find(
      (app) => app.id === id
    );

    if (!application) {
      return {
        status: 404,
        time: '12ms',
        message: 'Application introuvable.',
        content: {
          error: 'Not Found',
          applicationId,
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