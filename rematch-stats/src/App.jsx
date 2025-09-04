import { useState } from "react";

const jogadoresIniciais = [
  { id: 1, nome: "Daniel", partidas: 0, gols: 0, assistencias: 0, fedem: 0 },
  { id: 2, nome: "Lucas", partidas: 0, gols: 0, assistencias: 0, fedem: 0 },
  { id: 3, nome: "Mateus", partidas: 0, gols: 0, assistencias: 0, fedem: 0 },
];

export default function App() {
  const [jogadores, setJogadores] = useState(jogadoresIniciais);
  const [selecionado, setSelecionado] = useState(null);
  const [partida, setPartida] = useState({
    gols: "",
    assistencias: "",
    jogadorId: "",
  });

  const registrarPartida = () => {
    if (!partida.jogadorId) return alert("Selecione um jogador!");

    setJogadores((prev) =>
      prev.map((j) =>
        j.id === Number(partida.jogadorId)
          ? {
              ...j,
              partidas: j.partidas + 1,
              gols: j.gols + Number(partida.gols || 0),
              assistencias: j.assistencias + Number(partida.assistencias || 0),
              fedem:
                (j.gols + Number(partida.gols || 0)) * 1.5 +
                (j.assistencias + Number(partida.assistencias || 0)) * 1.2,
            }
          : j
      )
    );

    setPartida({ gols: "", assistencias: "", jogadorId: "" });
    alert("Partida registrada com sucesso!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">
        Rematch – Estatísticas do Time
      </h1>

      <div className="max-w-lg mx-auto bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-bold mb-4">Registrar Partida</h2>
        <div className="mb-2">
          <label className="block">Jogador</label>
          <select
            value={partida.jogadorId}
            onChange={(e) =>
              setPartida({ ...partida, jogadorId: e.target.value })
            }
            className="w-full border rounded p-2"
          >
            <option value="">Selecione</option>
            {jogadores.map((j) => (
              <option key={j.id} value={j.id}>
                {j.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-2">
          <div>
            <label>Gols</label>
            <input
              type="number"
              value={partida.gols}
              onChange={(e) =>
                setPartida({ ...partida, gols: e.target.value })
              }
              className="w-full border rounded p-2"
            />
          </div>
          <div>
            <label>Assistências</label>
            <input
              type="number"
              value={partida.assistencias}
              onChange={(e) =>
                setPartida({ ...partida, assistencias: e.target.value })
              }
              className="w-full border rounded p-2"
            />
          </div>
        </div>

        <button
          onClick={registrarPartida}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Registrar
        </button>
      </div>

      {!selecionado ? (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {jogadores.map((j) => (
            <div
              key={j.id}
              className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-lg transition"
              onClick={() => setSelecionado(j)}
            >
              <h2 className="text-xl font-semibold">{j.nome}</h2>
              <p>Partidas: {j.partidas}</p>
              <p>Gols: {j.gols}</p>
              <p>Assistências: {j.assistencias}</p>
              <p className="font-bold text-purple-600">
                Fedem: {j.fedem.toFixed(1)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">{selecionado.nome}</h2>
          <p>Partidas: {selecionado.partidas}</p>
          <p>Gols: {selecionado.gols}</p>
          <p>Assistências: {selecionado.assistencias}</p>
          <p className="text-lg font-semibold text-purple-600">
            Fedem: {selecionado.fedem.toFixed(1)}
          </p>
          <button
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            onClick={() => setSelecionado(null)}
          >
            Voltar
          </button>
        </div>
      )}
    </div>
  );
}
