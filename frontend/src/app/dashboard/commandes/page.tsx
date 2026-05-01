export default function Commandes() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-black text-agricole">Commandes</h1>
      <div className="mt-5 overflow-x-auto rounded-md border border-[#ded4bd] bg-white">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-sable">
            <tr>
              <th className="p-3">Référence</th>
              <th className="p-3">Céréale</th>
              <th className="p-3">Quantité</th>
              <th className="p-3">Statut</th>
              <th className="p-3">Montant</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-3">CMD-DEMO</td>
              <td className="p-3">Mil</td>
              <td className="p-3">1 000 kg</td>
              <td className="p-3">En attente</td>
              <td className="p-3">330 000 FCFA</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

