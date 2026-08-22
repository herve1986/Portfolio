import React, { useState } from 'react';
import { Circle, Database, Play } from 'lucide-react';
import type { PlaygroundData } from '../types/project';

type ProjectDetailsProps = {
  title: string;
  playground: PlaygroundData;
};

type Application = {
  id: number;
  nom: string;
  categorie: string;
  description?: string;
};

type ConsoleResponse = {
  status: number;
  time: string;
  message: string;
  content: Record<string, unknown>;
};

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  title,
  playground,
}) => {
  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(0);

  const selectedEndpoint =
    playground.endpoints[selectedEndpointIndex];

  // Petite "base de données" simulée
  const [applications, setApplications] = useState<Application[]>([
    {
      id: 1,
      nom: 'Hermes',
      categorie: 'Communication',
      description: 'Envois de messages en interne aux agents',
    },
    {
      id: 2,
      nom: 'Midas',
      categorie: 'Comptabilité',
      description: 'Gestion du budget pour chaque département',
    },
  ]);

  // Valeurs du POST
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('');

  // Valeur du GET
  const [applicationId, setApplicationId] = useState('');

  // Réponse affichée dans la console
  const [consoleResponse, setConsoleResponse] =
    useState<ConsoleResponse | null>(null);

  const handleSelectEndpoint = (index: number) => {
    setSelectedEndpointIndex(index);
    setConsoleResponse(null);
  };

  const handleRunRequest = () => {
    /*
     * POST
     */
    if (
      selectedEndpoint.method === 'POST' &&
      selectedEndpoint.path === '/api/hub/applications'
    ) {
      if (!nom.trim() || !categorie.trim()) {
        setConsoleResponse({
          status: 400,
          time: '8ms',
          message: 'Les champs nom et catégorie sont obligatoires.',
          content: {
            error: 'Bad Request',
          },
        });

        return;
      }

      const newApplication: Application = {
        id:
          applications.length > 0
            ? Math.max(...applications.map((app) => app.id)) + 1
            : 1,
        nom,
        categorie,
      };

      setApplications((current) => [
        ...current,
        newApplication,
      ]);

      setConsoleResponse({
        status: 201,
        time: '36ms',
        message: 'Application créée avec succès.',
        content: newApplication,
      });

      return;
    }

    /*
     * GET
     */
    if (
      selectedEndpoint.method === 'GET' &&
      selectedEndpoint.path === '/api/hub/{applicationId}'
    ) {
      const id = Number(applicationId);

      const application = applications.find(
        (app) => app.id === id
      );

      if (!application) {
        setConsoleResponse({
          status: 404,
          time: '12ms',
          message: 'Application introuvable.',
          content: {
            error: 'Not Found',
            applicationId,
          },
        });

        return;
      }

      setConsoleResponse({
        status: 200,
        time: '18ms',
        message: 'Application récupérée avec succès.',
        content: application,
      });
    }
  };

  const getMethodClasses = (
    method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  ) => {
    switch (method) {
      case 'POST':
        return 'border-yellow-400/50 text-yellow-400';

      case 'GET':
        return 'border-emerald-400/50 text-emerald-400';

      case 'PUT':
        return 'border-blue-400/50 text-blue-400';

      case 'DELETE':
        return 'border-red-400/50 text-red-400';

      default:
        return 'border-white/20 text-zinc-400';
    }
  };

  return (
    <div className="mt-10 w-full border border-white/20 bg-black/40 text-zinc-300">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-white/20 px-6 py-4">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span>&gt;_</span>
          <span>{title}</span>
          <span>·</span>
          <span>Playground</span>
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
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Endpoints
          </p>

          {/* Endpoint selection */}
          <div className="space-y-3">
            {playground.endpoints.map((endpoint, index) => {
              const isSelected =
                selectedEndpointIndex === index;

              return (
                <button
                  key={`${endpoint.method}-${endpoint.path}`}
                  type="button"
                  onClick={() => handleSelectEndpoint(index)}
                  className={`
                    flex w-full items-start gap-4
                    px-3 py-4 text-left
                    transition
                    ${
                      isSelected
                        ? 'border border-white/30 bg-white/[0.05]'
                        : 'border border-transparent hover:border-white/10 hover:bg-white/[0.03]'
                    }
                  `}
                >
                  <span
                    className={`
                      border px-2 py-1
                      font-mono text-[10px]
                      ${getMethodClasses(endpoint.method)}
                    `}
                  >
                    {endpoint.method}
                  </span>

                  <div>
                    <p className="font-mono text-sm text-zinc-200">
                      {endpoint.path}
                    </p>

                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      {endpoint.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* POST FORM */}
          {selectedEndpoint.method === 'POST' && (
            <div className="mt-7 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                Request body
              </p>

              <div>
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Nom
                </label>

                <input
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Hermes"
                  className="w-full border border-white/15 bg-white/[0.02]  px-4 py-3 *: font-mono text-sm  text-white outline-none  transition placeholder:text-zinc-600 focus:border-white/40"/>
              </div>

              <div>
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Catégorie
                </label>

                <input
                  type="text"
                  value={categorie}
                  onChange={(e) =>
                    setCategorie(e.target.value)
                  }
                  placeholder="Communication"
                  className="
                    w-full
                    border border-white/15
                    bg-white/[0.02]
                    px-4 py-3
                    font-mono text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-zinc-600
                    focus:border-white/40
                  "
                />
              </div>
            </div>
          )}

          {/* GET FORM */}
          {selectedEndpoint.method === 'GET' && (
            <div className="mt-7">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                Path parameters
              </p>

              <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Application ID
              </label>

              <input
                value={applicationId}
                onChange={(e) =>
                  setApplicationId(e.target.value)
                }
                placeholder="1"
                className="
                  w-full
                  border border-white/15
                  bg-white/[0.02]
                  px-4 py-3
                  font-mono text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-zinc-700
                  focus:border-white/40
                "
              />
            </div>
          )}

          {/* RUN */}
          <button
            type="button"
            onClick={handleRunRequest}
            className="
              mt-7 inline-flex items-center gap-3
              border border-white/70
              px-5 py-3
              font-mono text-[10px]
              uppercase tracking-[0.3em]
              text-white
              transition
              hover:bg-white
              hover:text-black
            "
          >
            <Play className="h-3.5 w-3.5" />
            Run request
          </button>
        </div>

        {/* RIGHT - CONSOLE */}
        <div className="min-h-[350px] p-7 lg:col-span-7">
          <div className="flex items-start justify-between gap-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Console
            </p>

            {consoleResponse && (
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                Status{' '}
                <span
                  className={
                    consoleResponse.status >= 200 &&
                    consoleResponse.status < 300
                      ? 'text-emerald-400'
                      : 'text-red-400'
                  }
                >
                  {consoleResponse.status}
                </span>
                {' — '}
                Time{' '}
                <span className="text-zinc-300">
                  {consoleResponse.time}
                </span>
              </p>
            )}
          </div>

          {/* Command */}
          <div className="mt-5 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span
                className={`
                  border px-2 py-1
                  font-mono text-[10px]
                  ${getMethodClasses(selectedEndpoint.method)}
                `}
              >
                {selectedEndpoint.method}
              </span>

              <span className="font-mono text-xs text-zinc-400">
                {selectedEndpoint.method === 'GET' &&
                applicationId
                  ? selectedEndpoint.path.replace(
                      '{applicationId}',
                      applicationId
                    )
                  : selectedEndpoint.path}
              </span>
            </div>
          </div>

          {/* Console output */}
          <div className="mt-6">
            {!consoleResponse ? (
              <div className="flex items-center">
                <span className="font-mono text-sm text-zinc-500">
                  // En attente d'une requête...
                </span>

                <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-zinc-600" />
              </div>
            ) : (
              <div className="space-y-5">
                {/* Message */}
                <p
                  className={`font-mono text-sm ${
                    consoleResponse.status >= 200 &&
                    consoleResponse.status < 300
                      ? 'text-emerald-400'
                      : 'text-red-400'
                  }`}
                >
                  {consoleResponse.status >= 200 &&
                  consoleResponse.status < 300
                    ? '✓'
                    : '✕'}{' '}
                  {consoleResponse.message}
                </p>

                {/* JSON */}
                <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-zinc-300">
                  {JSON.stringify(
                    consoleResponse.content,
                    null,
                    2
                  )}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SCHEMA */}
      <div className="border-t border-white/20 px-7 py-7">
        <div className="flex items-center gap-3">
          <Database className="h-4 w-4 text-zinc-500" />

          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Schema
          </p>

          <span className="text-zinc-700">·</span>

          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-300">
            Tables
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {playground.schema.map((table) => (
            <div
              key={table.name}
              className="border border-white/20 bg-white/[0.015]"
            >
              <div className="border-b border-white/20 px-5 py-4">
                <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                  {table.name}
                </h4>
              </div>

              <div className="space-y-4 px-5 py-4 font-mono text-sm">
                {table.fields.map((field) => (
                  <div
                    key={field.name}
                    className="flex items-center justify-between"
                  >
                    <span className="text-zinc-300">
                      {field.primary && (
                        <span className="mr-2 text-white">
                          ◆
                        </span>
                      )}

                      {field.name}
                    </span>

                    <span className="text-zinc-600">
                      {field.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};