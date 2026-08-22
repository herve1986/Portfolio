import React from 'react';
import { Database, Play, Circle } from 'lucide-react';

type ProjectDetailsProps = {
  title: string;
  description: string;
  tech: string[];
};

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  title,
  description,
  tech,
}) => {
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

      {/* Upper section */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left panel */}
        <div className="border-b border-white/20 p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Endpoints
          </p>

          <div className="space-y-3">
            <button className="flex w-full items-start gap-4 border border-white/10 bg-white/[0.02] px-3 py-4 text-left transition hover:border-white/15 hover:bg-white/[0.04]">
              <span className="border border-yellow-400/50 px-2 py-1 font-mono text-[10px] text-yellow-400">
                POST
              </span>

              <div>
                <p className="font-mono text-sm text-zinc-200">
                  /api/demo/{title.toLowerCase().replaceAll(' ', '-')}
                </p>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Run project endpoint
                </p>
              </div>
            </button>

            <button className="flex w-full items-start gap-4 px-3 py-4 text-left transition hover:bg-white/[0.03]">
              <span className="border border-emerald-400/50 px-2 py-1 font-mono text-[10px] text-emerald-400">
                GET
              </span>

              <div>
                <p className="font-mono text-sm text-zinc-200">
                  /api/demo/project/details
                </p>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Inspect project details
                </p>
              </div>
            </button>
          </div>

          <button className="mt-7 inline-flex items-center gap-3 border border-white/70 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black">
            <Play className="h-3.5 w-3.5" />
            Run request
          </button>
        </div>

        {/* Right panel */}
        <div className="min-h-[260px] p-7 lg:col-span-7">
          <div className="flex items-start justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Response
            </p>

            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Status — Time —
            </p>
          </div>

          <div className="mt-5">
            <p className="font-mono text-sm leading-7 text-zinc-300">
              <span className="mr-3 text-zinc-500">//</span>
              {description}
              <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-zinc-500 align-middle" />
            </p>
          </div>
        </div>
      </div>

      {/* Schema section */}
      <div className="border-t border-white/20 px-7 py-7">
        <div className="flex items-center gap-3">
          <Database className="h-4 w-4 text-zinc-500" />

          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Schema
          </p>

          <span className="text-zinc-700">·</span>

          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-300">
            Project technologies
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {tech.map((item, index) => (
            <div
              key={item}
              className={`
                border bg-white/[0.015]
                ${
                  index === 0
                    ? 'border-white/50'
                    : 'border-white/20'
                }
              `}
            >
              <div className="border-b border-white/20 px-5 py-4">
                <h4 className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
                  {item}
                </h4>
              </div>

              <div className="space-y-4 px-5 py-4 font-mono text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">◆ id</span>
                  <span className="text-zinc-600">uuid</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">name</span>
                  <span className="text-zinc-600">text</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">active</span>
                  <span className="text-zinc-600">bool</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};