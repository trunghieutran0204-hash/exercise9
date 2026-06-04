import "./App.css";

import { Greeting, Counter, SimpleCard, SimpleWebsite } from "./Component";

function App() {
  const cardData = {
    title: "Hoai Nguyen - FPT DaNang",
    description: "Mobile: 0982827763",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/6/68/Logo_FPT_Education.png",
  };

  return (
    <div style={{ padding: "20px" }}>
      <section className="exercise-section">
        <h3 style={{ borderBottom: "1px solid #ccc" }}>
          1 & 2. Basic Components
        </h3>

        <Greeting />
      </section>

      <section className="exercise-section">
        <h3 style={{ borderBottom: "1px solid #ccc" }}>
          3. Counter Application
        </h3>
        <Counter />
      </section>

      <section className="exercise-section">
        <h3 style={{ borderBottom: "1px solid #ccc" }}>4. Simple Card</h3>
        <SimpleCard item={cardData} />
      </section>

      <section className="exercise-section">
        <h3 style={{ borderBottom: "1px solid #ccc" }}>5. Simple Website</h3>
        <SimpleWebsite />
      </section>
    </div>
  );
}

export default App;
