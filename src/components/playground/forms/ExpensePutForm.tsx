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

         <select
          value={expenseCategorie}
          onChange={(e) => onExpenseCategorieChange(e.target.value)}
          className="w-full border border-white/15 bg-black px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-white/40"
        >
          <option value="Voiture">Voiture</option>
          <option value="Vélo">Vélo</option>
          <option value="Transport en commun">Transport en commun</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          Statut
        </label>

        <select
          value={expenseStatut}
          onChange={(e) => onExpenseStatutChange(e.target.value as Expense['statut'])}
          className="w-full border border-white/15 bg-black px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-white/40"
        >
          <option value="En attente">En attente</option>
          <option value="Validée">Validée</option>
          <option value="Refusée">Refusée</option>
        </select>
      </div>
    </div>
  );
};