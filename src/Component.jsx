import { useState } from "react";

// 1, 2

export const Greeting = () => (
  <div>
    <h2>Hello, World!</h2>
    <p>Mình là sinh viên FPT, rất vui được làm quen với React Components!</p>
  </div>
);

// 3
export const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", margin: "20px 0" }}>
      <button className="counter-btn" onClick={() => setCount(count - 1)}>
        -
      </button>
      <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{count}</span>
      <button className="counter-btn" onClick={() => setCount(count + 1)}>
        +
      </button>
    </div>
  );
};

// 4

const Title = ({ text }) => <h3 className="card-title">{text}</h3>;
const Description = ({ text }) => <p className="card-description">{text}</p>;
const Image = ({ url }) => (
  <div className="card-image-wrapper">
    <img src={url} alt="Card visual" />
  </div>
);

export const SimpleCard = ({ item }) => {
  return (
    <div className="simple-card-container">
      <Image url={item.imageUrl} />
      <div className="card-content-wrapper">
        <Title text={item.title} />
        <Description text={item.description} />
      </div>
    </div>
  );
};

// 5
const WebsiteHeader = () => (
  <header className="web-header">
    <div className="logo-container">
      <img
        src={
          "https://upload.wikimedia.org/wikipedia/commons/6/68/Logo_FPT_Education.png"
        }
        alt="FPT University Logo"
      />
    </div>
    <nav className="web-nav">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
);

const WebsiteContent = () => (
  <main className="web-content">
    <h3>About</h3>
    <p>This is the about section of the website.</p>

    <h3>Contact</h3>
    <p>For any inquiries, please contact us at example@example.com.</p>
  </main>
);

const WebsiteFooter = () => (
  <footer className="web-footer">
    <small>© 2023 Website. All rights reserved.</small>
  </footer>
);

export const SimpleWebsite = () => (
  <div className="website-container">
    <WebsiteHeader />
    <WebsiteContent />
    <WebsiteFooter />
  </div>
);
