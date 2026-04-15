export default function Home({ entrar }) {
  return (
    <div style={styles.container} onClick={entrar}>
      <img src="https://via.placeholder.com/150" alt="logo" />
      <h1>Jogo</h1>
      <p>Toque para entrar</p>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
};