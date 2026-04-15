export default function Menu({ navegar }) {
  return (
    <div style={styles.container}>
      <h2>Escolhe uma opção</h2>

      <div style={styles.botoes}>
        <button onClick={() => navegar("galo")}>1 - Galo</button>
        <button onClick={() => navegar("quiz")}>2 - Quiz</button>
        <button onClick={() => navegar("direitos")}>3 - Direitos</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    paddingTop: "40px",
  },
  botoes: {
    position: "fixed",
    bottom: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-around",
    padding: "10px",
    background: "#eee",
  },
};