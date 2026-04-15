import { useState } from "react";
import Home from "./components/Home";
import Menu from "./components/Menu";
import Galo from "./components/Galo";
import Quiz from "./components/Quiz";
import Direitos from "./components/Direitos";

function App() {
  const [tela, setTela] = useState("home");

  if (tela === "home") return <Home entrar={() => setTela("menu")} />;
  if (tela === "menu") return <Menu navegar={setTela} />;
  if (tela === "galo") return <Galo voltar={() => setTela("menu")} />;
  if (tela === "quiz") return <Quiz voltar={() => setTela("menu")} />;
  if (tela === "direitos") return <Direitos voltar={() => setTela("menu")} />;

  return null;
}

export default App;