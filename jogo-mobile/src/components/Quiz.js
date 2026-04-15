import { useState } from "react";

const perguntas = [
  {
    pergunta: "Capital de Portugal?",
    opcoes: ["Lisboa", "Porto", "Faro", "Braga"],
    correta: 0,
  },
  // adiciona até 20 perguntas aqui
];

export default function Quiz({ voltar }) {
  const [index, setIndex] = useState(0);

  if (index >= perguntas.length) {
    return (
      <div>
        <h2>Fim do Quiz!</h2>
        <button onClick={voltar}>Voltar</button>
      </div>
    );
  }

  const atual = perguntas[index];

  return (
    <div style={{ textAlign: "center" }}>
      <h3>{atual.pergunta}</h3>

      {atual.opcoes.map((op, i) => (
        <button key={i} onClick={() => setIndex(index + 1)}>
          {op}
        </button>
      ))}
    </div>
  );
}