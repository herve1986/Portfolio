import React from "react";

export const Square: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] border border-white/10 p-6 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">

      <div className="relative w-full aspect-[500/309] max-h-[360px] my-auto border border-white/30 grid grid-cols-[309fr_191fr] grid-rows-[191fr_118fr] overflow-hidden">

        {/* C# */}
        <div className="group flex items-center justify-center border-r border-white/30 row-span-2 transition-colors duration-500 hover:bg-white/[0.03]">
          <span
            className="
              font-mono 
              font-bold 
              text-7xl 
              sm:text-8xl 
              text-white/85 
              transition-all 
              duration-500 
              group-hover:text-white
              group-hover:scale-110
            "
          >
            C#
          </span>
        </div>


        {/* Java */}
        <div className="group flex items-center justify-center border-b border-white/30 transition-colors duration-500 hover:bg-white/[0.03]">
          <span
            className="
              font-mono
              font-bold
              text-2xl
              sm:text-3xl
              text-white/85
              transition-all
              duration-500
              group-hover:text-white
              group-hover:scale-110
            "
          >
            Java
          </span>
        </div>

        {/* PHP */}
        <div className="group flex items-center justify-center transition-colors duration-500 hover:bg-white/[0.03]">
          <span
            className="
              font-mono
              font-bold
              text-lg
              sm:text-1xl
              text-white/85
              transition-all
              duration-500
              group-hover:text-white
              group-hover:scale-110
            "
          >
            PHP
          </span>
        </div>
      </div>

      <div className="flex justify-between items-end text-[11px] font-mono tracking-widest text-zinc-400 uppercase py-4 border-t border-white/30">
        <span className="text-zinc-500">
          DISPONIBLE POUR VOS PROJETS
        </span>
      </div>

      <div>
        <a
          href="/cv.pdf"
          download="Hervé-Vandendrisse-cv.pdf"
          data-testid="download-cv"
          data-cursor="hover"
          className="group relative inline-flex items-center gap-3 border border-white px-6 py-3 font-mono-tech text-[10px] tracking-[0.25em] uppercase overflow-hidden"
          style={{ opacity: 1, transform: "none" }}
        >
          <span
            className="relative z-10 flex items-center gap-3 text-white group-hover:text-black transition-colors duration-300"
          >
            Télécharger CV

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-down w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>

            <span className="text-zinc-500 group-hover:text-zinc-700 transition-colors">
              .PDF
            </span>
          </span>

          <span
            className="absolute inset-0 bg-white scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-400 ease-out"
          />
        </a>
      </div>

    </div>
  );
};