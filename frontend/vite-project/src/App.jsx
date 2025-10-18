import React, { useState, useRef } from "react";
import "./App.css";

const SUGGESTIONS = [
  {
    label: "📄 Zusammenfassung",
    text: "Fasse diesen Text in einfachen Stichpunkten zusammen.",
  },
  {
    label: "💡 Konzepte erklären",
    text: "Erkläre mir die wichtigsten Konzepte aus dem Text.",
  },
  {
    label: "🧠 Eselsbrücken",
    text: "Erstelle kreative Eselsbrücken, um den Stoff besser zu merken.",
  },
  {
    label: "📝 Prüfungsvorbereitung",
    text: "Hilf mir bei der Vorbereitung auf eine Prüfung zu diesem Thema.",
  },
];

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef();
  const [pdfText, setPdfText] = useState(""); // Speichert den letzten PDF-Text
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPdfName, setSelectedPdfName] = useState("");

  // PDF löschen Funktion ENTFERNT

  const askAI = async (promptText) => {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch(`${window.location.origin}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText ?? input }),
      });
      const answer = await res.text();
      setOutput(answer);
    } catch (e) {
      setOutput("Fehler beim Abrufen der Antwort.");
    }
    setLoading(false);
  };

  // PDF automatisch verarbeiten, sobald ausgewählt
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedPdfName(file.name);
    setLoading(true);
    setOutput("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${window.location.origin}/chat/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setPdfText(data.text); // PDF-Text speichern
      setInput(""); // Textfeld leeren, damit kein PDF-Inhalt angezeigt wird
      setOutput(
        "Ich habe deine Datei analysiert. Was möchtest du als Nächstes tun?\n\n" +
          data.suggestions.join("\n\n")
      );
    } catch (e) {
      setOutput("Fehler beim Verarbeiten der PDF.");
    }
    setLoading(false);
  };

  const handleSuggestion = (suggestionText) => {
    // Wenn PDF-Text vorhanden, kombiniere Suggestion mit PDF-Text
    let prompt;
    if (pdfText) {
      prompt = suggestionText + "\n\n" + pdfText;
    } else {
      prompt = suggestionText + "\n\n" + input;
    }
    // setInput(prompt); // NICHT mehr ins Textfeld übernehmen
    askAI(prompt);
  };

  return (
    <div className={"studysync-bg " + (darkMode ? "studysync-dark" : "studysync-light")} style={{ minHeight: "100vh", minWidth: "100vw", height: "auto", overflowY: "auto" }}>
      <div
        className={
          "studysync-container" +
          (darkMode ? " studysync-container-dark" : " studysync-container-light")
        }
        style={{
          minHeight: "100vh",
          maxHeight: "100vh",
          height: "100vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto"
        }}
      >
        <header className="studysync-header">
          <span className="studysync-logo" role="img" aria-label="Buch">📘</span>
          <h1>StudySync Lern-Assistent</h1>
          <button
            className="studysync-theme-toggle"
            onClick={() => setDarkMode((d) => !d)}
            title={darkMode ? "Wechsel zu hellem Modus" : "Wechsel zu dunklem Modus"}
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </header>
        <section className="studysync-section studysync-upload-section">
          <label htmlFor="pdfFile" className="studysync-label">PDF hochladen</label>
          <div className="studysync-upload-row">
            {!pdfText ? (
              <>
                <input
                  type="file"
                  id="pdfFile"
                  accept="application/pdf"
                  ref={fileInputRef}
                  className="studysync-file-input"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
                <button
                  className="studysync-action-btn"
                  style={{ minWidth: 140 }}
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  type="button"
                >
                  📄 PDF auswählen
                </button>
              </>
            ) : (
              <>
                <span
                  className="studysync-pdf-name"
                  style={{
                    marginRight: 12,
                    color: '#4a90e2',
                    fontWeight: 500,
                    fontSize: '1.05em',
                    maxWidth: 220,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    background: darkMode ? '#1a2340' : '#eaf2ff',
                    borderRadius: '0.6em',
                    padding: '0.3em 0.9em',
                    border: darkMode ? '1px solid #3a4666' : '1px solid #b8c6e6',
                    display: 'inline-block',
                    verticalAlign: 'middle',
                  }}
                  title={selectedPdfName}
                >
                  {selectedPdfName || 'PDF geladen'}
                </span>
                <button
                  className="studysync-action-btn studysync-pdf-remove-btn"
                  style={{ minWidth: 140, background: '#e74c3c', color: '#fff', marginLeft: 4 }}
                  onClick={() => {
                    setPdfText("");
                    setInput("");
                    setOutput("");
                    setSelectedPdfName("");
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  type="button"
                >
                  🗑️ PDF löschen
                </button>
              </>
            )}
          </div>
        </section>
        <section className="studysync-section studysync-input-section">
          <label htmlFor="input" className="studysync-label">Frage oder Notizen eingeben</label>
          <textarea
            id="input"
            className="studysync-textarea"
            placeholder={pdfText ? "Stelle eine Frage zum PDF..." : "Gib deine Notizen oder eine Frage ein..."}
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={false}
          />
          <button
            onClick={() => {
              if (pdfText && input.trim()) {
                askAI(input + "\n\n" + pdfText);
              } else if (pdfText) {
                askAI(pdfText);
              } else {
                askAI();
              }
            }}
            className="studysync-action-btn"
            disabled={loading || (!input.trim() && !pdfText)}
          >
            Frage stellen
          </button>
        </section>
        <section className="studysync-section studysync-suggestions">
          <h3>Was möchtest du tun?</h3>
          <div className="studysync-suggestion-btns">
            {SUGGESTIONS.map((s) => (
              <button key={s.label} className="studysync-suggestion-btn" onClick={() => handleSuggestion(s.text)}>
                {s.label}
              </button>
            ))}
          </div>
        </section>
        <section className="studysync-section studysync-output-section">
          <h3>Antwort</h3>
          <div
            id="output"
            className={
              "studysync-output " +
              (darkMode
                ? "studysync-textarea studysync-output-dark"
                : "studysync-textarea studysync-output-light")
            }
            style={{
              background: darkMode ? "#23293a" : "#f3f6ff",
              color: darkMode ? "#e6eaff" : "#1a2340",
              border: darkMode ? "1.5px solid #3a4666" : "1.5px solid #b8c6e6",
              boxShadow: darkMode
                ? "0 2px 12px 0 rgba(30,40,80,0.25)"
                : "0 2px 12px 0 rgba(180,200,255,0.18)",
              fontSize: "1.08em",
              padding: "1.1em 1.2em",
              borderRadius: "1.1em",
              transition: "background 0.3s, color 0.3s",
              width: "100%",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              height: "auto",
              maxHeight: "none"
            }}
          >
            {output}
          </div>
          {loading && (
            <div id="loader" style={{ textAlign: "center" }}>
              <div className="loader"></div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
