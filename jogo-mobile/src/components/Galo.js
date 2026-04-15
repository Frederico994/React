import { useState } from "react";

export default function Galo({ voltar }) {
  const [tab, setTab] = useState(Array(9).fill(null));
  const [jogador, setJogador] = useState("X");

  function jogar(i) {
    if (tab[i]) return;
    const novo = [...tab];
    novo[i] = jogador;
    setTab(novo);
    setJogador(jogador === "X" ? "O" : "X");
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Jogo do Galo</h2>
      <div style={grid}>
        {tab.map((v, i) => (
          <button key={i} style={cell} onClick={() => jogar(i)}>
            {v}
          </button>
        ))}
      </div>

      <button onClick={voltar}>Voltar</button>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 100px)",
  justifyContent: "center",
};

const cell = {
  width: "100px",
  height: "100px",
  fontSize: "24px",
};