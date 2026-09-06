import type { Endpoint } from '../../types/project';
import { useLanguage } from '../../context/LanguageContext';

export type ConsoleResponse = {
  status: number;
  time: string;
  message: string;
  content: unknown;
};

type ResponseConsoleProps = {
  endpoint: Endpoint;
  displayedPath: string;
  response: ConsoleResponse | null;
  loading?: boolean;
};

const getMethodClasses = (method: 'GET' | 'POST' | 'PUT' | 'DELETE') => {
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

export const ResponseConsole = ({
  endpoint,
  displayedPath,
  response,
  loading = false,
}: ResponseConsoleProps) => {
  const { t } = useLanguage();

  const isSuccess =
    response !== null &&
    response.status >= 200 &&
    response.status < 300;

  return (
    <div className="min-h-[350px] p-7 lg:col-span-7">
      <div className="flex items-start justify-between gap-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          {t.responseConsole.console}
        </p>

        {response && !loading && (
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            {t.responseConsole.status}{' '}
            <span className={isSuccess ? 'text-emerald-400' : 'text-red-400'}>
              {response.status}
            </span>
            {' — '}
            {t.responseConsole.time}{' '}
            <span className="text-zinc-300">{response.time}</span>
          </p>
        )}
      </div>

      <div className="mt-5 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span
            className={`border px-2 py-1 font-mono text-[10px] ${getMethodClasses(
              endpoint.method
            )}`}
          >
            {endpoint.method}
          </span>

          <span className="font-mono text-xs text-zinc-400">
            {displayedPath}
          </span>
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="flex items-center">
            <span className="font-mono text-sm text-yellow-400">
              {t.responseConsole.loading}
            </span>

            <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-yellow-400" />
          </div>
        ) : !response ? (
          <div className="flex items-center">
            <span className="font-mono text-sm text-zinc-500">
              {t.responseConsole.waiting}
            </span>

            <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-zinc-600" />
          </div>
        ) : (
          <div className="space-y-5">
            <p
              className={`font-mono text-sm ${
                isSuccess ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {isSuccess ? '✓' : '✕'} {response.message}
            </p>

            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-zinc-300">
              {JSON.stringify(response.content, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};