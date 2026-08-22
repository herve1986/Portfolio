import { API_URL } from "../config/api";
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

      return {
        status: response.status,
        time: `${Math.round(end - start)}ms`,
        message: 'Armées récupérées avec succès.',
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
  };
};