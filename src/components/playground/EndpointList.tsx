import type { Endpoint } from '../../types/project';
import { useLanguage } from '../../context/LanguageContext';

type EndpointListProps = {
  endpoints: Endpoint[];
  selectedEndpointIndex: number;
  onSelectEndpoint: (index: number) => void;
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

export const EndpointList = ({
  endpoints,
  selectedEndpointIndex,
  onSelectEndpoint,
}: EndpointListProps) => {
  const { language } = useLanguage();

  return (
    <>
      <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
        Endpoints
      </p>

      <div className="space-y-3">
        {endpoints.map((endpoint, index) => {
          const isSelected = selectedEndpointIndex === index;

          return (
            <button
              key={`${endpoint.method}-${endpoint.path}`}
              type="button"
              onClick={() => onSelectEndpoint(index)}
              className={`flex w-full items-start gap-4 px-3 py-4 text-left transition ${isSelected ? 'border border-white/30 bg-white/[0.05]' : 'border border-transparent hover:border-white/10 hover:bg-white/[0.03]'}`}
            >
              <span className={`border px-2 py-1 font-mono text-[10px] ${getMethodClasses(endpoint.method)}`}>
                {endpoint.method}
              </span>

              <div>
                <p className="font-mono text-sm text-zinc-200">
                  {endpoint.path}
                </p>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                  {endpoint.label[language]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};