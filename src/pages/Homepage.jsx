import React, { memo } from "react";

const HomePage = memo(({ navigate }) => {
  return (
    <main className="app-container no-shift">
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">
            WELCOME TO BEAN<br />MACHINE COFFEE SHOP
          </h1>
          <p className="hero-subtitle">Select an action to continue.</p>

          <div className="button-group">
            <button
              className="button"
              onClick={() => navigate("order")}
              aria-label="Go to Order Page"
            >
              Order 🛒
            </button>
            <button
              className="button"
              onClick={() => navigate("customers")}
              aria-label="Go to Customer List"
            >
              Customer List
            </button>
          </div>
        </div>
      </section>

      <footer className="app-footer">
        <p>
          ☕ Created by <strong>Group 1</strong> — Free Elective Project © 2025
        </p>
      </footer>
    </main>
  );
});

export default HomePage;
