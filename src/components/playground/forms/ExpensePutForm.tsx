import type { Expense } from '../../../data/mocks/mockNoteDeFrais';
import { useLanguage } from '../../../context/LanguageContext';

type ExpensePutFormProps = {
  expenseId: string;
  expenseLibelle: string;
  expenseMontant: string;
  expenseCategorie: string;
  expenseStatut: string;
  onExpenseIdChange: (value: string) => void;
  onExpenseLibelleChange: (value: string) => void;
  onExpenseMontantChange: (value: string) => void;
  onExpenseCategorieChange: (value: string) => void;
  onExpenseStatutChange: (value: string) => void;
};

export const ExpensePutForm = ({
  expenseId,
  expenseLibelle,
  expenseMontant,
  expenseCategorie,
  expenseStatut,
  onExpenseIdChange,
  onExpenseLibelleChange,
  onExpenseMontantChange,
  onExpenseCategorieChange,
  onExpenseStatutChange,
}: ExpensePutFormProps) => {
  const { t } = useLanguage();

  return (
    <div className="mt-7 space-y-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
        {t.expensePutForm.requestBody}
      </p>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.expensePutForm.expenseId}
        </label>

        <input
          type="number"
          min="1"
          value={expenseId}
          onChange={(e) => onExpenseIdChange(e.target.value)}
          placeholder="1"
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.expensePutForm.label}
        </label>

        <input
          type="text"
          value={expenseLibelle}
          onChange={(e) => onExpenseLibelleChange(e.target.value)}
          placeholder={t.expensePutForm.placeholders.label}
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.expensePutForm.amount}
        </label>

        <input
          type="number"
          min="0"
          step="0.01"
          value={expenseMontant}
          onChange={(e) => onExpenseMontantChange(e.target.value)}
          placeholder="48.50"
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.expensePutForm.category}
        </label>

        <div className="relative">
          <select
            value={expenseCategorie}
            onChange={(e) => onExpenseCategorieChange(e.target.value)}
            className="w-full appearance-none border border-white/15 bg-white/[0.02] px-4 py-3 pr-10 font-mono text-sm text-white outline-none transition hover:border-white/25 focus:border-white/40 focus:ring-0"
          >
            <option value="" disabled className="bg-black text-zinc-500">
              {t.expensePutForm.categoryPlaceholder}
            </option>

            <option value="Voiture" className="bg-black text-white">
              {t.expensePutForm.categories.car}
            </option>

            <option value="Vélo" className="bg-black text-white">
              {t.expensePutForm.categories.bike}
            </option>

            <option value="Transport en commun" className="bg-black text-white">
              {t.expensePutForm.categories.publicTransport}
            </option>
          </select>

          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
            ↓
          </span>
        </div>
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {t.expensePutForm.status}
        </label>

        <div className="relative">
          <select
            value={expenseStatut}
            onChange={(e) => onExpenseStatutChange(e.target.value)}
            className="w-full appearance-none border border-white/15 bg-white/[0.02] px-4 py-3 pr-10 font-mono text-sm text-white outline-none transition hover:border-white/25 focus:border-white/40 focus:ring-0"
          >
            <option value="" disabled className="bg-black text-zinc-500">
              {t.expensePutForm.statusPlaceholder}
            </option>

            <option value="En attente" className="bg-black text-white">
              {t.expensePutForm.statuses.pending}
            </option>

            <option value="Validée" className="bg-black text-white">
              {t.expensePutForm.statuses.approved}
            </option>

            <option value="Refusée" className="bg-black text-white">
              {t.expensePutForm.statuses.rejected}
            </option>
          </select>

          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
            ↓
          </span>
        </div>
      </div>
    </div>
  );
};