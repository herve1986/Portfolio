
import React, { useState } from 'react';
import { Circle, Play } from 'lucide-react';

import type { PlaygroundData } from '../types/project';

import { EndpointList } from './playground/EndpointList';
import { ResponseConsole } from './playground/ResponseConsole';
import type { ConsoleResponse } from './playground/ResponseConsole';
import { SchemaPanel } from './playground/SchemaPanel';

import { HubPostForm } from './playground/forms/HubPostForm';
import { HubGetForm } from './playground/forms/HubGetForm';
import { ExpensePutForm } from './playground/forms/ExpensePutForm';

import { useHubPlayground } from './hooks/useHubPlayground';
import { useExpensePlayground } from './hooks/useExpensePlayground';
import { useProxyTacticalPlayground } from './hooks/useProxyTacticalPlayground';
import { useBumblebeesPlayground } from './hooks/useBumblebeesPlayground';

import { useLanguage } from '../context/LanguageContext';

type ProjectDetailsProps = {
  title: string;
  playground: PlaygroundData;
};

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  title,
  playground,
}) => {
  const { t } = useLanguage();

  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(0);

  const selectedEndpoint = playground.endpoints[selectedEndpointIndex];

  // HUB
  const { createApplication, getApplicationById } = useHubPlayground();

  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('');
  const [applicationId, setApplicationId] = useState('');

  // NOTE DE FRAIS
  const { getExpenses, updateExpense } = useExpensePlayground();

  const [expenseId, setExpenseId] = useState('');
  const [expenseLibelle, setExpenseLibelle] = useState('');
  const [expenseMontant, setExpenseMontant] = useState('');
  const [expenseCategorie, setExpenseCategorie] = useState('');
  const [expenseStatut, setExpenseStatut] = useState('');

  // PROXY TACTICAL
  const { getArmies, getUniverses } = useProxyTacticalPlayground();

  // BUMBLEBEES
  const { getGroups, getConcerts } = useBumblebeesPlayground();

  // LOADING
  const [loading, setLoading] = useState(false);

  // CONSOLE
  const [consoleResponse, setConsoleResponse] =
    useState<ConsoleResponse | null>(null);

  const handleSelectEndpoint = (index: number) => {
    setSelectedEndpointIndex(index);
    setConsoleResponse(null);
    setLoading(false);
  };

  const handleRunRequest = async () => {
    if (!selectedEndpoint) return;

    // HUB - POST
    if (
      selectedEndpoint.method === 'POST' &&
      selectedEndpoint.path === '/api/hub/applications'
    ) {
      setConsoleResponse(
        await createApplication(nom, categorie)
      );
      return;
    }

    // HUB - GET
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/hub/{applicationId}'
    ) {
      setConsoleResponse(
        await getApplicationById(applicationId)
      );
      return;
    }

    // NOTE DE FRAIS - GET
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/expenses'
    ) {
      setConsoleResponse(await getExpenses());
      return;
    }

    // NOTE DE FRAIS - PUT
    if (
      selectedEndpoint.method === 'PUT' &&
      selectedEndpoint.path === '/api/expenses/{expenseId}'
    ) {
      setConsoleResponse(
        await updateExpense({
          expenseId,
          libelle: expenseLibelle,
          montant: expenseMontant,
          categorie: expenseCategorie,
          statut: expenseStatut,
        })
      );
      return;
    }

    // PROXY TACTICAL - GET ARMIES
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/Armies'
    ) {
      setLoading(true);
      setConsoleResponse(null);

      try {
        const response = await getArmies();
        setConsoleResponse(response);
      } finally {
        setLoading(false);
      }

      return;
    }

    // PROXY TACTICAL - GET UNIVERSES
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/Universes'
    ) {
      setLoading(true);
      setConsoleResponse(null);

      try {
        const response = await getUniverses();
        setConsoleResponse(response);
      } finally {
        setLoading(false);
      }

      return;
    }

    // BUMBLEBEES - GET GROUPS WITH MUSICS
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/groups/'
    ) {
      setLoading(true);
      setConsoleResponse(null);

      try {
        const response = await getGroups();
        setConsoleResponse(response);
      } finally {
        setLoading(false);
      }

      return;
    }

    // BUMBLEBEES - GET CONCERTS
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/concerts/'
    ) {
      setLoading(true);
      setConsoleResponse(null);

      try {
        const response = await getConcerts();
        setConsoleResponse(response);
      } finally {
        setLoading(false);
      }

      return;
    }

    // FALLBACK
    setConsoleResponse({
      status: 400,
      time: '5ms',
      message: t.projectDetails.endpointNotSimulated,
      content: {
        method: selectedEndpoint.method,
        path: selectedEndpoint.path,
      },
    });
  };

  const getDisplayedPath = () => {
    // HUB
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/hub/{applicationId}' &&
      applicationId
    ) {
      return selectedEndpoint.path.replace(
        '{applicationId}',
        applicationId
      );
    }

    // NOTE DE FRAIS
    if (
      selectedEndpoint.method === 'PUT' &&
      selectedEndpoint.path === '/api/expenses/{expenseId}' &&
      expenseId
    ) {
      return selectedEndpoint.path.replace(
        '{expenseId}',
        expenseId
      );
    }

    return selectedEndpoint.path;
  };

  return (
    <div className="mt-10 w-full border border-white/20 bg-black/40 text-zinc-300">

      {/* TOP BAR */}
      <div className="flex items-center justify-between border-b border-white/20 px-6 py-4">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span>&gt;_</span>
          <span>{title}</span>
          <span>·</span>
          <span>{t.projectDetails.playground}</span>
        </div>

        <div className="flex items-center gap-3">
          <Circle className="h-2.5 w-2.5 fill-red-500 text-red-500" />
          <Circle className="h-2.5 w-2.5 fill-yellow-500 text-yellow-500" />
          <Circle className="h-2.5 w-2.5 fill-emerald-500 text-emerald-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">

        {/* LEFT */}
        <div className="border-b border-white/20 p-7 lg:col-span-5 lg:border-b-0 lg:border-r lg:border-white/20">

          <EndpointList
            endpoints={playground.endpoints}
            selectedEndpointIndex={selectedEndpointIndex}
            onSelectEndpoint={handleSelectEndpoint}
          />

          {/* HUB POST */}
          {selectedEndpoint.method === 'POST' &&
            selectedEndpoint.path === '/api/hub/applications' && (
              <HubPostForm
                nom={nom}
                categorie={categorie}
                onNomChange={setNom}
                onCategorieChange={setCategorie}
              />
            )}

          {/* HUB GET */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/api/hub/{applicationId}' && (
              <HubGetForm
                applicationId={applicationId}
                onApplicationIdChange={setApplicationId}
              />
            )}

          {/* NOTE DE FRAIS GET */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/api/expenses' && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  {t.projectDetails.noParameterRequired}
                </p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-600">
                  {t.projectDetails.expensesDescription}
                </p>
              </div>
            )}

          {/* NOTE DE FRAIS PUT */}
          {selectedEndpoint.method === 'PUT' &&
            selectedEndpoint.path === '/api/expenses/{expenseId}' && (
              <ExpensePutForm
                expenseId={expenseId}
                expenseLibelle={expenseLibelle}
                expenseMontant={expenseMontant}
                expenseCategorie={expenseCategorie}
                expenseStatut={expenseStatut}
                onExpenseIdChange={setExpenseId}
                onExpenseLibelleChange={setExpenseLibelle}
                onExpenseMontantChange={setExpenseMontant}
                onExpenseCategorieChange={setExpenseCategorie}
                onExpenseStatutChange={setExpenseStatut}
              />
            )}

          {/* PROXY TACTICAL GET ARMIES */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/api/Armies' && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  {t.projectDetails.noParameterRequired}
                </p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-600">
                  {t.projectDetails.armiesDescription}
                </p>
              </div>
            )}

          {/* PROXY TACTICAL GET UNIVERSES */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/api/Universes' && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  {t.projectDetails.noParameterRequired}
                </p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-600">
                  {t.projectDetails.universesDescription}
                </p>
              </div>
            )}

          {/* BUMBLEBEES GET GROUPS */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/groups/' && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  {t.projectDetails.noParameterRequired}
                </p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-600">
                  {t.projectDetails.groupsDescription}
                </p>
              </div>
            )}

          {/* BUMBLEBEES GET CONCERTS */}
          {selectedEndpoint.method === 'GET' &&
            selectedEndpoint.path === '/concerts/' && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  {t.projectDetails.noParameterRequired}
                </p>

                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-600">
                  {t.projectDetails.concertsDescription}
                </p>
              </div>
            )}

          {/* RUN */}
          <button
            type="button"
            onClick={handleRunRequest}
            disabled={loading}
            className="mt-7 inline-flex items-center gap-3 border border-white/70 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black disabled:cursor-wait disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" />

            {loading
              ? t.projectDetails.loading
              : t.projectDetails.runRequest}
          </button>
        </div>

        {/* CONSOLE */}
        <ResponseConsole
          endpoint={selectedEndpoint}
          displayedPath={getDisplayedPath()}
          response={consoleResponse}
          loading={loading}
        />
      </div>

      {/* SCHEMA */}
      <SchemaPanel
        schema={playground.schema}
        relations={playground.relations}
      />
    </div>
  );
};
