import type { Expense } from '../../../data/mocks/mockNoteDeFrais';

type ExpensePutFormProps = {
  expenseId: string;
  expenseLibelle: string;
  expenseMontant: string;
  expenseCategorie: string;
  expenseStatut: Expense['statut'];
  onExpenseIdChange: (value: string) => void;
  onExpenseLibelleChange: (value: string) => void;
  onExpenseMontantChange: (value: string) => void;
  onExpenseCategorieChange: (value: string) => void;
  onExpenseStatutChange: (value: Expense['statut']) => void;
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
  return (
    <div className="mt-7 space-y-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
        Request body
      </p>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          Expense ID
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
          Libellé
        </label>

        <input
          type="text"
          value={expenseLibelle}
          onChange={(e) => onExpenseLibelleChange(e.target.value)}
          placeholder="Déplacement client Bruxelles"
          className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/40"
        />
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          Montant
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
          Catégorie
        </label>

        <div className="relative">
          <select
            value={expenseCategorie}
            onChange={(e) => onExpenseCategorieChange(e.target.value)}
            className="w-full appearance-none border border-white/15 bg-white/[0.02] px-4 py-3 pr-10 font-mono text-sm text-white outline-none transition hover:border-white/25 focus:border-white/40 focus:ring-0"
          >
            <option value="" disabled className="bg-black text-zinc-500">
              Sélectionner une catégorie
            </option>
            <option value="Voiture" className="bg-black text-white">
              Voiture
            </option>
            <option value="Vélo" className="bg-black text-white">
              Vélo
            </option>
            <option value="Transport en commun" className="bg-black text-white">
              Transport en commun
            </option>
          </select>

          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
            ↓
          </span>
        </div>
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          Statut
        </label>

        <div className="relative">
          <select
            value={expenseStatut}
            onChange={(e) =>
              onExpenseStatutChange(e.target.value as Expense['statut'])
            }
            className="w-full appearance-none border border-white/15 bg-white/[0.02] px-4 py-3 pr-10 font-mono text-sm text-white outline-none transition hover:border-white/25 focus:border-white/40 focus:ring-0"
          >
            <option value="" disabled className="bg-black text-zinc-500">
              Sélectionner un statut
            </option>
            <option value="En attente" className="bg-black text-white">
              En attente
            </option>
            <option value="Validée" className="bg-black text-white">
              Validée
            </option>
            <option value="Refusée" className="bg-black text-white">
              Refusée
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