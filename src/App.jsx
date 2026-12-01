import { useLayoutEffect, useRef, useState } from "react";
import { getWeatherResponse, describeWeather } from "./weather.js";
import {
  About,
  Certificates,
  Contact,
  Navigation,
  Projects,
  Skills,
} from "./Sections.jsx";

const lockedMessage = "There is something you haven't seen yet!";
const unlockedMessage = "You have unlocked the secret message! by loading the weather and being in dark mode.";

export default function App() {
  const [weatherDescription, setWeatherDescription] = useState("Press the button");
  const [secretMessage, setSecretMessage] = useState(lockedMessage);
  const weatherIsLoaded = useRef(false);

  useLayoutEffect(() => {
    const date = new Date();
    alert(
      "Welcome to my portfolio! You are viewing this page on\n" +
      date.getHours() + ":" + date.getMinutes() + ", on the " +
      date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear() +
      ".\nI hope you enjoy your visit!"
    );
    document.body.dataset.theme = localStorage.getItem("theme") || "light";
  }, []);

  function showSecretElement() {
    const showMessage = weatherIsLoaded.current && document.body.dataset.theme === "dark";
    setSecretMessage(showMessage ? unlockedMessage : lockedMessage);
  }

  function toggleTheme() {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";

  document.body.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  showSecretElement();
}

  async function loadWeather() {
    try {
      const response = await getWeatherResponse();
      if (!response.ok) {
        weatherIsLoaded.current = false;
        throw new Error(`Request failed: ${response.status}`);
      }

      weatherIsLoaded.current = true;
      const data = await response.json();
      setWeatherDescription(describeWeather(data.current));
      showSecretElement();
    } catch (error) {
      console.error("Could not load the weather:", error);
      setWeatherDescription("Weather could not be loaded.");
    }
  }

  return (
    <>
      <section id="theme">
        <button
  id="themeBtn"
  type="button"
  onClick={toggleTheme}
  aria-label="Switch color theme"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      className="moon"
      d="M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z"
    />

    <g className="sun">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </g>
  </svg>
        </button>
      </section>
      <Navigation />
      <About />
      <Projects />
      <Skills />
      <Certificates />
      <section id="weather">
        <div>
          <h1>Weather</h1>
        </div>
        <div id="weatherInfo">
          <p>The weather information where i live, KSA, Al-madinah Al-Munawwarah:</p>
          <p id="weatherDescription">{weatherDescription}</p>
        </div>
        <div>
          <button id="weatherBtn" onClick={loadWeather}>Refresh Weather</button>
        </div>
      </section>
            <Contact />

      <section id="mdry">
        <p id="mdryDescription" aria-live="polite">
          {secretMessage}
        </p>
      </section>
    </>
  );
}

