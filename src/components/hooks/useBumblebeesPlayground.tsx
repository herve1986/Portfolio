
import { BUMBLEBEES_API_URL } from '../config/api';
import type { ConsoleResponse } from '../playground/ResponseConsole';
import { useLanguage } from '../../context/LanguageContext';

export const useBumblebeesPlayground = () => {
  const { t } = useLanguage();

  const getGroups = async (): Promise<ConsoleResponse> => {
    const start = performance.now();

    try {
      const response = await fetch(`${BUMBLEBEES_API_URL}/groups/`);
      const data = await response.json();

      if (!response.ok) {
        return {
          status: response.status,
          time: `${Math.round(performance.now() - start)}ms`,
          message: t.bumblebeesPlayground.groupsFetchError,
          content: data,
        };
      }

      return {
        status: response.status,
        time: `${Math.round(performance.now() - start)}ms`,
        message: t.bumblebeesPlayground.groupsFetchSuccess,
        content: data,
      };
    } catch (error) {
      console.error('Erreur Bumblebees groups :', error);

      return {
        status: 500,
        time: `${Math.round(performance.now() - start)}ms`,
        message: t.bumblebeesPlayground.serverUnavailable,
        content: { error: String(error) },
      };
    }
  };

  const getConcerts = async (): Promise<ConsoleResponse> => {
    const start = performance.now();

    try {
      const response = await fetch(`${BUMBLEBEES_API_URL}/concerts/`);
      const data = await response.json();

      if (!response.ok) {
        return {
          status: response.status,
          time: `${Math.round(performance.now() - start)}ms`,
          message: t.bumblebeesPlayground.concertsFetchError,
          content: data,
        };
      }

      return {
        status: response.status,
        time: `${Math.round(performance.now() - start)}ms`,
        message: t.bumblebeesPlayground.concertsFetchSuccess,
        content: data,
      };
    } catch (error) {
      console.error('Erreur Bumblebees concerts :', error);

      return {
        status: 500,
        time: `${Math.round(performance.now() - start)}ms`,
        message: t.bumblebeesPlayground.serverUnavailable,
        content: { error: String(error) },
      };
    }
  };

  return {
    getGroups,
    getConcerts,
  };
};
