import { useState, useEffect } from "react";
import "./index.css";

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/seed/1/500/300",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/seed/2/500/300",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/seed/3/500/300",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/seed/4/500/300",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/seed/5/500/300",
    },
  ],
};

function Navbar() {
  const links = ["Home", "About Me", "Contact"];
  return (
    <nav
      className="flex items-center justify-between px-8 py-4 sticky top-0 z-50"
      style={{ background: "#f6db00" }}
    >
      <span
        className="text-base font-bold tracking-tight"
        style={{
          background: "linear-gradient(to bottom, #000 0%, #21325e 60%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Andhika Fadhlan W
      </span>

      <ul className="flex gap-1 list-none m-0 p-0">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm font-semibold px-3 py-1.5 rounded-md transition-all duration-200 no-underline"
              style={{ color: "#21325e" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(33,50,94,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Card({ title, body, image, id }) {
  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col transition-all duration-300"
      style={{
        background: "var(--bg)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow)";
        e.currentTarget.style.borderColor = "var(--accent-border)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      <div className="relative">
        <img
          src={image}
          alt={`Post ${id}`}
          className="w-full h-44 object-cover block"
        />
        <span
          className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded"
          style={{
            background: "#f6db00",
            color: "#21325e",
            fontFamily: "var(--mono)",
          }}
        >
          #{String(id).padStart(2, "0")}
        </span>
      </div>

      <div className="p-5 flex flex-col gap-2 flex-1">
        <h2
          className="text-base font-medium leading-snug capitalize m-0"
          style={{
            color: "var(--text-h)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </h2>
        <p
          className="text-sm leading-relaxed whitespace-pre-line flex-1"
          style={{
            color: "var(--text)",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {body}
        </p>
        <button
          className="mt-3 text-sm font-bold rounded-md py-1.5 transition-all duration-200 cursor-pointer"
          style={{
            color: "#21325e",
            background: "#f6db00",
            border: "none",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#e5cc00";
            e.currentTarget.style.boxShadow =
              "0 2px 8px rgba(246,219,0,0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#f6db00";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Read more
        </button>
      </div>
    </div>
  );
}

function CardsSection() {
  return (
    <section
      className="px-8 py-10"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="ticks" />
      <div className="mb-8">
        <h2 style={{ color: "var(--text-h)", marginBottom: "4px" }}>
          Latest Posts
        </h2>
        <p className="text-sm" style={{ color: "var(--text)" }}>
          Browse through our collection of articles
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {response.results.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            title={item.title}
            body={item.body}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!hasInteracted) return;
    if (count !== 0 && count % 10 === 0) {
      alert(`Milestone! Count reached ${count} 🎉`);
    }
  }, [count]);

  const increment = () => { setHasInteracted(true); setCount((c) => c + 1); };
  const decrement = () => { setHasInteracted(true); setCount((c) => c - 1); };
  const reset = () => { setHasInteracted(false); setCount(0); };

  return (
    <section
      className="px-8 py-10"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="ticks" />

      <div className="flex flex-col items-center gap-6 py-4">
        <div className="text-center">
          <h2 style={{ color: "var(--text-h)", marginBottom: "4px" }}>
            Counter Demo
          </h2>
          <p className="text-sm" style={{ color: "var(--text)" }}>
            useState + useEffect · alert fires on every multiple of 10
          </p>
        </div>

        <div
          className="text-8xl font-light select-none px-10 py-6 rounded-2xl"
          style={{
            fontFamily: "var(--mono)",
            color: count === 0 ? "var(--text)" : "#21325e",
            background: count === 0 ? "var(--code-bg)" : "#f6db00",
            border: "1px solid var(--border)",
            transition: "all 0.25s ease",
            minWidth: "200px",
            textAlign: "center",
            boxShadow: count !== 0 ? "0 4px 20px rgba(246,219,0,0.35)" : "none",
          }}
        >
          {count}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={decrement}
            className="w-12 h-12 rounded-full text-xl font-bold transition-all duration-200 cursor-pointer"
            style={{
              color: "#21325e",
              background: "#f6db00",
              border: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(246,219,0,0.5)";
              e.currentTarget.style.background = "#e5cc00";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.background = "#f6db00";
            }}
          >
            −
          </button>

          <button
            onClick={reset}
            className="px-5 h-10 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer"
            style={{
              color: "var(--text-h)",
              background: "var(--social-bg)",
              border: "1px solid var(--border)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--shadow)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            Reset
          </button>

          <button
            onClick={increment}
            className="w-12 h-12 rounded-full text-xl font-bold transition-all duration-200 cursor-pointer"
            style={{
              color: "#21325e",
              background: "#f6db00",
              border: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(246,219,0,0.5)";
              e.currentTarget.style.background = "#e5cc00";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.background = "#f6db00";
            }}
          >
            +
          </button>
        </div>

        <p
          className="text-xs px-4 py-2 rounded-md"
          style={{
            color: "var(--text)",
            background: "var(--code-bg)",
            fontFamily: "var(--mono)",
          }}
        >
          useState(count) · useEffect([count])
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <>
      <div
        className="ticks"
        style={{ borderTop: "1px solid var(--border)" }}
      />
      <footer
        className="py-5 text-center text-sm"
        style={{
          borderTop: "1px solid var(--border)",
          color: "var(--text)",
        }}
      >
        © {new Date().getFullYear()}{" "}
        <span
          className="font-semibold"
          style={{ color: "#f6db00" }}
        >
          Andhika Fadhlan W
        </span>{" "}
        · Praktikum SBD Modul 10
      </footer>
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CardsSection />
        <CounterDemo />
      </main>
      <Footer />
    </>
  );
}
