type ProxyTacticalGetFormProps = {
  fileId: string;
  onFileIdChange: (value: string) => void;
};

export const ProxyTacticalGetForm = ({
  fileId,
  onFileIdChange,
}: ProxyTacticalGetFormProps) => {
  return (
    <div className="mt-7">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
        Path parameters
      </p>

      <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
        File ID
      </label>

      <input
        type="text"
        value={fileId}
        onChange={(e) => onFileIdChange(e.target.value)}
        placeholder="1"
        className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-white/40"
      />
    </div>
  );
};