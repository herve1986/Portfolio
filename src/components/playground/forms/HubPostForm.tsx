import { useLanguage } from '../../../context/LanguageContext';

type HubPostFormProps = {
  nom: string;
  categorie: string;
  onNomChange: (value: string) => void;
  onCategorieChange: (value: string) => void;
};

export const HubPostForm = ({
  nom,
  categorie,
  onNomChange,
  onCategorieChange,
}: HubPostFormProps) => {
  const { t } = useLanguage();

  return (
    <div className="mt-7 space-y-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
        {t.hubPostForm.requestBody}
      </p>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.hubPostForm.name}
        </label>

        <input
          type="text"
          value={nom}
          onChange={(e) => onNomChange(e.target.value)}
          placeholder="Hermes"
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.hubPostForm.category}
        </label>

        <input
          type="text"
          value={categorie}
          onChange={(e) => onCategorieChange(e.target.value)}
          placeholder="Communication"
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>
    </div>
  );
};