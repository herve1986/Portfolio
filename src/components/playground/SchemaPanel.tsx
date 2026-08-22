import { Database } from 'lucide-react';
import type { SchemaRelation, SchemaTable } from '../../types/project';

type SchemaPanelProps = {
  schema: SchemaTable[];
  relations?: SchemaRelation[];
};

export const SchemaPanel = ({
  schema,
  relations = [],
}: SchemaPanelProps) => {
  const firstTable = schema[0];
  const secondTable = schema[1];
  const relation = relations[0];

  return (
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

      {schema.length === 2 && relation ? (
        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)]">
          {/* TABLE 1 */}
          <div className="w-full min-w-0 border border-white/20 bg-white/[0.015]">
            <div className="border-b border-white/20 px-5 py-4">
              <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                {firstTable.name}
              </h4>
            </div>

            <div className="space-y-4 px-5 py-4 font-mono text-sm">
              {firstTable.fields.map((field) => (
                <div key={field.name} className="flex items-center justify-between gap-4">
                  <span className="min-w-0 truncate text-zinc-300">
                    {field.primary && <span className="mr-2 text-white">◆</span>}
                    {field.name}
                  </span>

                  <span className="shrink-0 text-zinc-600">
                    {field.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RELATION */}
          <div className="hidden items-start justify-center pt-5 md:flex">
            <div className="flex w-full items-center justify-center">
              <span className="mr-2 font-mono text-xs font-semibold text-white">
                1
              </span>

              <div className="h-px flex-1 bg-white/40" />

              <span className="ml-2 font-mono text-xs font-semibold text-white">
                N
              </span>
            </div>
          </div>

          {/* TABLE 2 */}
          <div className="w-full min-w-0 border border-white/20 bg-white/[0.015]">
            <div className="border-b border-white/20 px-5 py-4">
              <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                {secondTable.name}
              </h4>
            </div>

            <div className="space-y-4 px-5 py-4 font-mono text-sm">
              {secondTable.fields.map((field) => (
                <div key={field.name} className="flex items-center justify-between gap-4">
                  <span className="min-w-0 truncate text-zinc-300">
                    {field.primary && <span className="mr-2 text-white">◆</span>}
                    {field.name}
                  </span>

                  <span className="shrink-0 text-zinc-600">
                    {field.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {schema.map((table) => (
            <div key={table.name} className="min-w-0 border border-white/20 bg-white/[0.015]">
              <div className="border-b border-white/20 px-5 py-4">
                <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                  {table.name}
                </h4>
              </div>

              <div className="space-y-4 px-5 py-4 font-mono text-sm">
                {table.fields.map((field) => (
                  <div key={field.name} className="flex items-center justify-between gap-4">
                    <span className="min-w-0 truncate text-zinc-300">
                      {field.primary && <span className="mr-2 text-white">◆</span>}
                      {field.name}
                    </span>

                    <span className="shrink-0 text-zinc-600">
                      {field.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};