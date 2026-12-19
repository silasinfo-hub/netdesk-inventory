import { useEffect, useState } from "react";

type Asset = {
  id: string;
  tag: string;
  name: string;
  department?: string | null;
  status: "IN_USE" | "AVAILABLE" | "MAINTENANCE" | "RETIRED";
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333/api/v1";

export function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/assets`)
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar ativos");
        return res.json();
      })
      .then((json) => setAssets(json.data ?? []))
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 900, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>NetDesk IT Inventory</h1>
      <p>Inventário de ativos de TI e controle operacional.</p>
      {error && <p style={{ color: "#b91c1c" }}>{error}</p>}
      <table width="100%" cellPadding={8} style={{ borderCollapse: "collapse", marginTop: "1rem" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
            <th>Patrimônio</th>
            <th>Ativo</th>
            <th>Setor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td>{asset.tag}</td>
              <td>{asset.name}</td>
              <td>{asset.department || "-"}</td>
              <td>{asset.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default App;
