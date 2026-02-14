import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "R3xLn8GtOUiL3wJIx40f1w==aPD3Yte8gEu2DpeY";

function App() {
  const [quote, setQuote] = useState("Загрузка...");
  const [author, setAuthor] = useState("");


  const getQuote = async () => {
    setQuote("Загрузка...");
    setAuthor("");

    try {
      const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
        headers: {
          "X-Api-Key": API_KEY
        }
      });

      const data = await response.json();
      setQuote(`"${data[0].quote}"`);
      setAuthor(`— ${data[0].author}`);
    } catch (e) {
      setQuote("Ошибка загрузки ❌");
      setAuthor("");
      console.error(e);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <>
      <div className="overlay"></div>

      <div className="quote-card">
        <p className="quote-text">{quote}</p>
        <div className="divider"></div>
        <div className="bottom">
          <span className="author">{author}</span>
          <button title="New quote" onClick={getQuote}></button>
        </div>
      </div>
    </>
  );
}

export default App;
