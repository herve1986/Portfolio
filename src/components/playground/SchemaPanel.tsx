import { Database } from 'lucide-react';
import type { SchemaTable } from '../../types/project';

type SchemaPanelProps = {
  schema: SchemaTable[];
};

export const SchemaPanel = ({
  schema,
}: SchemaPanelProps) => {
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

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {schema.map((table) => (
          <div key={table.name} className="border border-white/20 bg-white/[0.015]">
            <div className="border-b border-white/20 px-5 py-4">
              <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                {table.name}
              </h4>
            </div>

            <div className="space-y-4 px-5 py-4 font-mono text-sm">
              {table.fields.map((field) => (
                <div key={field.name} className="flex items-center justify-between">
                  <span className="text-zinc-300">
                    {field.primary && <span className="mr-2 text-white">◆</span>}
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
  );
};