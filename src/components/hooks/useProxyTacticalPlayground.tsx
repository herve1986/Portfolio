import { API_URL } from '../config/api';
import type { ConsoleResponse } from '../playground/ResponseConsole';
import { useLanguage } from '../../context/LanguageContext';

export const useProxyTacticalPlayground = () => {
  const { t } = useLanguage();

  const getArmies = async (): Promise<ConsoleResponse> => {
    const start = performance.now();

    try {
      console.log("API_URL:", API_URL);
      console.log("URL finale:", `${API_URL}/api/Armies`);


      const response = await fetch(`${API_URL}/api/Armies`);
      const data = await response.json();
      const end = performance.now();

      if (!response.ok) {
        return {
          status: response.status,
          time: `${Math.round(end - start)}ms`,
          message: t.proxyTacticalPlayground.armiesFetchError,
          content: data,
        };
      }

      const armies40k = data.filter(
        (army: any) => army.universe?.universeName === 'Warhammer 40,000'
      );

      return {
        status: response.status,
        time: `${Math.round(end - start)}ms`,
        message: t.proxyTacticalPlayground.armiesFetchSuccess,
        content: armies40k,
      };
    } catch {
      const end = performance.now();

      return {
        status: 500,
        time: `${Math.round(end - start)}ms`,
        message: t.proxyTacticalPlayground.serverUnavailable,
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
          message: t.proxyTacticalPlayground.universesFetchError,
          content: data,
        };
      }

      return {
        status: response.status,
        time: `${Math.round(end - start)}ms`,
        message: t.proxyTacticalPlayground.universesFetchSuccess,
        content: data,
      };
    } catch {
      const end = performance.now();

      return {
        status: 500,
        time: `${Math.round(end - start)}ms`,
        message: t.proxyTacticalPlayground.serverUnavailable,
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