import React from "react";

export const FibonacciSpiral: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] border border-white/10 p-6 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">

      {/* Golden Ratio Grid */}
      <div className="relative w-full aspect-[500/309] max-h-[360px] my-auto border border-white/30 grid grid-cols-[309fr_191fr] grid-rows-[191fr_118fr] overflow-hidden">

        {/* C# - Large square */}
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


        {/* Java - Top right */}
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


        {/* PHP - Bottom right */}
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


      {/* Footer Info */}
      <div className="flex justify-between items-end text-[11px] font-mono tracking-widest text-zinc-400 uppercase pt-4 border-t border-white/5">
        <span className="text-zinc-500">
          DISPONIBLE POUR VOS PROJETS
        </span>
      </div>

    </div>
  );
};