import React, { useState } from "react";

const checks = [
  { label: "At least 8 characters", test: (password) => password.length >= 8 },
  { label: "One uppercase letter", test: (password) => /[A-Z]/.test(password) },
  { label: "One lowercase letter", test: (password) => /[a-z]/.test(password) },
  { label: "One number", test: (password) => /\d/.test(password) },
  {
    label: "One special character",
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
];

const ratings = [
  { label: "Very weak", tone: "very-weak" },
  { label: "Weak", tone: "weak" },
  { label: "Fair", tone: "fair" },
  { label: "Strong", tone: "strong" },
  { label: "Very strong", tone: "very-strong" },
];

function App() {
  const [password, setPassword] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const passedChecks = checks.filter((check) => check.test(password)).length;
  const rating = password ? ratings[Math.max(0, passedChecks - 1)] : null;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="SecureCheck home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3.5 19 6v5.3c0 4.5-2.9 7.6-7 9.2-4.1-1.6-7-4.7-7-9.2V6l7-2.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="m9 12 2 2 4-4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>SecureCheck</span>
        </a>
        <span className="privacy-pill">
          <span className="privacy-dot" />
          Private by design
        </span>
      </header>

      <section className="checker-layout" aria-labelledby="page-title">
        <div className="intro">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            PASSWORD HEALTH
          </div>
          <h1 id="page-title">
            Make your
            <br />
            password <span>stronger.</span>
          </h1>
          <p className="intro-copy">
            A strong password is your first line of defense. Check yours
            against the essentials in seconds.
          </p>

          <div className="privacy-note">
            <span className="lock-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <rect
                  x="4"
                  y="8.5"
                  width="12"
                  height="8.5"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="10" cy="12.5" r="1" fill="currentColor" />
              </svg>
            </span>
            <p>
              <strong>Your password stays yours.</strong>
              <br />
              It’s checked locally and never leaves this page.
            </p>
          </div>
        </div>

        <div className="checker-card">
          <div className="card-heading">
            <div>
              <h2>Test your password</h2>
              <p>See how it measures up to the basics.</p>
            </div>
            <span className="card-sparkle" aria-hidden="true">
              ✳
            </span>
          </div>

          <label className="field-label" htmlFor="password">
            YOUR PASSWORD
          </label>
          <div className="password-field">
            <input
              id="password"
              type={isVisible ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter a password"
              autoComplete="new-password"
              spellCheck="false"
              aria-describedby="password-hint"
            />
            <button
              className="visibility-button"
              type="button"
              onClick={() => setIsVisible((visible) => !visible)}
              aria-label={isVisible ? "Hide password" : "Show password"}
              aria-pressed={isVisible}
            >
              {isVisible ? (
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="m3 3 14 14M8.6 8.7a2 2 0 0 0 2.7 2.7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7.1 5.3A8 8 0 0 1 10 4.8c4.2 0 7 5.2 7 5.2a13 13 0 0 1-2.2 2.8M5.2 6.7A13 13 0 0 0 3 10s2.8 5.2 7 5.2c.8 0 1.6-.2 2.3-.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M3 10s2.8-5.2 7-5.2 7 5.2 7 5.2-2.8 5.2-7 5.2S3 10 3 10Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="10"
                    cy="10"
                    r="2.1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              )}
            </button>
          </div>
          <p className="field-hint" id="password-hint">
            Use a mix of characters to make it harder to guess.
          </p>

          <div className="strength-section" aria-live="polite">
            <div className="strength-heading">
              <span className="field-label">STRENGTH</span>
              <span className={`strength-rating ${rating?.tone || ""}`}>
                {rating?.label || "Awaiting input"}
              </span>
            </div>
            <div
              className="strength-meter"
              role="meter"
              aria-label="Password strength"
              aria-valuemin="0"
              aria-valuemax={checks.length}
              aria-valuenow={password ? passedChecks : 0}
              aria-valuetext={rating?.label || "No password entered"}
            >
              {checks.map((check, index) => (
                <span
                  className={`meter-segment ${
                    password && index < passedChecks ? rating.tone : ""
                  }`}
                  key={check.label}
                />
              ))}
            </div>
          </div>

          <div className="requirements">
            <h3>For a stronger password</h3>
            <ul>
              {checks.map((check) => {
                const passed = check.test(password);
                return (
                  <li className={passed ? "passed" : ""} key={check.label}>
                    <span className="check-icon" aria-hidden="true">
                      {passed ? (
                        <svg viewBox="0 0 16 16" fill="none">
                          <path
                            d="m3.5 8 3 3 6-6"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <span className="check-dash" />
                      )}
                    </span>
                    <span>{check.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>Small steps. Stronger security.</span>
        <span className="footer-divider" />
        <span>Nothing is saved or sent.</span>
      </footer>
    </main>
  );
}

export default App;
