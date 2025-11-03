"use client";
import { useState, useContext } from "react"; // Importe useContext
import styles from "./page.module.css";
import { ThemeContext } from "./ThemeContext"; // Importe o ThemeContext

export default function Home() {
  const [numberAleatorio, setNumberAleatorio] = useState(0);

  // ⭐️ Usando o Contexto
  const { theme, toggleTheme } = useContext(ThemeContext);

  function gerarNumeroAleatorio() {
    // Math.floor(Math.random() * (max - min) + min); -> De 1 a 100
    const novoNum = Math.floor(Math.random() * (100 - 1) + 1);
    setNumberAleatorio(novoNum);
  }

  // Define a classe da main com base no tema
  const mainClass = theme === "dark" ? styles.mainDark : styles.mainLight;

  return (
    <main className={`${styles.main} ${mainClass}`}>
      <div className={styles.container}>
        {/* Botão de alternância de tema */}
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙 Modo Escuro" : "☀️ Modo Claro"}
        </button>

        <h1>Número aleatório</h1>
        <h2>{numberAleatorio}</h2>
        <p>Click no botão abaixo para gerar um número aleatório</p>
        <button onClick={gerarNumeroAleatorio}>Gerar número</button>
      </div>
    </main>
  );
}
