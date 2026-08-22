import { API_URL } from '../config/api';
import type { ConsoleResponse } from '../playground/ResponseConsole';

export const useProxyTacticalPlayground = () => {
  const getArmies = async (): Promise<ConsoleResponse> => {
    const start = performance.now();

    try {
      const response = await fetch(`${API_URL}/api/Armies`);
      const data = await response.json();
      const end = performance.now();

      if (!response.ok) {
        return {
          status: response.status,
          time: `${Math.round(end - start)}ms`,
          message: 'Impossible de récupérer les armées.',
          content: data,
        };
      }

      const armies40k = data.filter(
        (army: any) => army.universe?.universeName === 'Warhammer 40,000'
      );

      return {
        status: response.status,
        time: `${Math.round(end - start)}ms`,
        message: 'Armées Warhammer 40,000 récupérées avec succès.',
        content: armies40k,
      };
    } catch {
      const end = performance.now();

      return {
        status: 500,
        time: `${Math.round(end - start)}ms`,
        message: 'Impossible de contacter le serveur.',
        content: {
          error: 'Network Error',
        },
      };
    }
  };

  const getUniverses = async (): Promise<ConsoleResponse> => {
    const start = performance.now();

    try {
      const response = await fetch(`${API_URL}/api/Universes`);
      const data = await response.json();
      const end = performance.now();

      if (!response.ok) {
        return {
          status: response.status,
          time: `${Math.round(end - start)}ms`,
          message: 'Impossible de récupérer les univers.',
          content: data,
        };
      }

      return {
        status: response.status,
        time: `${Math.round(end - start)}ms`,
        message: 'Univers récupérés avec succès.',
        content: data,
      };
    } catch {
      const end = performance.now();

      return {
        status: 500,
        time: `${Math.round(end - start)}ms`,
        message: 'Impossible de contacter le serveur.',
        content: {
          error: 'Network Error',
        },
      };
    }
  };

  return {
    getArmies,
    getUniverses,
  };
};