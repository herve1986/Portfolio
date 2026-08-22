type HubGetFormProps = {
  applicationId: string;
  onApplicationIdChange: (value: string) => void;
};

export const HubGetForm = ({
  applicationId,
  onApplicationIdChange,
}: HubGetFormProps) => {
  return (
    <div className="mt-7">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
        Path parameters
      </p>

      <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
        Application ID
      </label>

      <input
        type="number"
        min="1"
        value={applicationId}
        onChange={(e) => onApplicationIdChange(e.target.value)}
        placeholder="1"
        className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-white/40"
      />
    </div>
  );
};