import { useState, useCallback } from "react";

const LANGUAGES = [
  { code: "Afrikaans", label: "Afrikaans", flag: "🇿🇦" },
  { code: "Albanian", label: "Shqip", flag: "🇦🇱" },
  { code: "Amharic", label: "አማርኛ", flag: "🇪🇹" },
  { code: "Arabic", label: "العربية", flag: "🇸🇦" },
  { code: "Armenian", label: "Հայերեն", flag: "🇦🇲" },
  { code: "Assamese", label: "অসমীয়া", flag: "🇮🇳" },
  { code: "Aymara", label: "Aymar aru", flag: "🇧🇴" },
  { code: "Azerbaijani", label: "Azərbaycan", flag: "🇦🇿" },
  { code: "Bambara", label: "Bamanankan", flag: "🇲🇱" },
  { code: "Basque", label: "Euskara", flag: "🏴" },
  { code: "Belarusian", label: "Беларуская", flag: "🇧🇾" },
  { code: "Bengali", label: "বাংলা", flag: "🇧🇩" },
  { code: "Bhojpuri", label: "भोजपुरी", flag: "🇮🇳" },
  { code: "Bosnian", label: "Bosanski", flag: "🇧🇦" },
  { code: "Bulgarian", label: "Български", flag: "🇧🇬" },
  { code: "Catalan", label: "Català", flag: "🏴󠁥󠁳󠁣󠁴󠁿" },
  { code: "Cebuano", label: "Cebuano", flag: "🇵🇭" },
  { code: "Chinese (Simplified)", label: "中文(简体)", flag: "🇨🇳" },
  { code: "Chinese (Traditional)", label: "中文(繁體)", flag: "🇹🇼" },
  { code: "Corsican", label: "Corsu", flag: "🇫🇷" },
  { code: "Croatian", label: "Hrvatski", flag: "🇭🇷" },
  { code: "Czech", label: "Čeština", flag: "🇨🇿" },
  { code: "Danish", label: "Dansk", flag: "🇩🇰" },
  { code: "Dhivehi", label: "ދިވެހި", flag: "🇲🇻" },
  { code: "Dogri", label: "डोगरी", flag: "🇮🇳" },
  { code: "Dutch", label: "Nederlands", flag: "🇳🇱" },
  { code: "English", label: "English", flag: "🇺🇸" },
  { code: "Esperanto", label: "Esperanto", flag: "🌍" },
  { code: "Estonian", label: "Eesti", flag: "🇪🇪" },
  { code: "Ewe", label: "Eʋegbe", flag: "🇬🇭" },
  { code: "Filipino", label: "Filipino", flag: "🇵🇭" },
  { code: "Finnish", label: "Suomi", flag: "🇫🇮" },
  { code: "French", label: "Français", flag: "🇫🇷" },
  { code: "Frisian", label: "Frysk", flag: "🇳🇱" },
  { code: "Galician", label: "Galego", flag: "🇪🇸" },
  { code: "Georgian", label: "ქართული", flag: "🇬🇪" },
  { code: "German", label: "Deutsch", flag: "🇩🇪" },
  { code: "Greek", label: "Ελληνικά", flag: "🇬🇷" },
  { code: "Guarani", label: "Avañe'ẽ", flag: "🇵🇾" },
  { code: "Gujarati", label: "ગુજરાતી", flag: "🇮🇳" },
  { code: "Haitian Creole", label: "Kreyòl ayisyen", flag: "🇭🇹" },
  { code: "Hausa", label: "Hausa", flag: "🇳🇬" },
  { code: "Hawaiian", label: "ʻŌlelo Hawaiʻi", flag: "🇺🇸" },
  { code: "Hebrew", label: "עברית", flag: "🇮🇱" },
  { code: "Hindi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "Hmong", label: "Hmoob", flag: "🌏" },
  { code: "Hungarian", label: "Magyar", flag: "🇭🇺" },
  { code: "Icelandic", label: "Íslenska", flag: "🇮🇸" },
  { code: "Igbo", label: "Igbo", flag: "🇳🇬" },
  { code: "Ilocano", label: "Ilokano", flag: "🇵🇭" },
  { code: "Indonesian", label: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "Irish", label: "Gaeilge", flag: "🇮🇪" },
  { code: "Italian", label: "Italiano", flag: "🇮🇹" },
  { code: "Japanese", label: "日本語", flag: "🇯🇵" },
  { code: "Javanese", label: "Basa Jawa", flag: "🇮🇩" },
  { code: "Kannada", label: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "Kazakh", label: "Қазақ тілі", flag: "🇰🇿" },
  { code: "Khmer", label: "ខ្មែរ", flag: "🇰🇭" },
  { code: "Kinyarwanda", label: "Ikinyarwanda", flag: "🇷🇼" },
  { code: "Konkani", label: "कोंकणी", flag: "🇮🇳" },
  { code: "Korean", label: "한국어", flag: "🇰🇷" },
  { code: "Krio", label: "Krio", flag: "🇸🇱" },
  { code: "Kurdish (Kurmanji)", label: "Kurdî", flag: "🏳️" },
  { code: "Kurdish (Sorani)", label: "سۆرانی", flag: "🏳️" },
  { code: "Kyrgyz", label: "Кыргызча", flag: "🇰🇬" },
  { code: "Lao", label: "ລາວ", flag: "🇱🇦" },
  { code: "Latin", label: "Latina", flag: "🏛️" },
  { code: "Latvian", label: "Latviešu", flag: "🇱🇻" },
  { code: "Lingala", label: "Lingála", flag: "🇨🇩" },
  { code: "Lithuanian", label: "Lietuvių", flag: "🇱🇹" },
  { code: "Luganda", label: "Luganda", flag: "🇺🇬" },
  { code: "Luxembourgish", label: "Lëtzebuergesch", flag: "🇱🇺" },
  { code: "Macedonian", label: "Македонски", flag: "🇲🇰" },
  { code: "Maithili", label: "मैथिली", flag: "🇮🇳" },
  { code: "Malagasy", label: "Malagasy", flag: "🇲🇬" },
  { code: "Malay", label: "Bahasa Melayu", flag: "🇲🇾" },
  { code: "Malayalam", label: "മലയാളം", flag: "🇮🇳" },
  { code: "Maltese", label: "Malti", flag: "🇲🇹" },
  { code: "Maori", label: "Te Reo Māori", flag: "🇳🇿" },
  { code: "Marathi", label: "मराठी", flag: "🇮🇳" },
  { code: "Meitei (Manipuri)", label: "ꯃꯤꯇꯩ", flag: "🇮🇳" },
  { code: "Mizo", label: "Mizo ṭawng", flag: "🇮🇳" },
  { code: "Mongolian", label: "Монгол", flag: "🇲🇳" },
  { code: "Myanmar (Burmese)", label: "မြန်မာဘာသာ", flag: "🇲🇲" },
  { code: "Nepali", label: "नेपाली", flag: "🇳🇵" },
  { code: "Norwegian", label: "Norsk", flag: "🇳🇴" },
  { code: "Nyanja (Chichewa)", label: "Chichewa", flag: "🇲🇼" },
  { code: "Odia (Oriya)", label: "ଓଡ଼ିଆ", flag: "🇮🇳" },
  { code: "Oromo", label: "Afaan Oromoo", flag: "🇪🇹" },
  { code: "Pashto", label: "پښتو", flag: "🇦🇫" },
  { code: "Persian", label: "فارسی", flag: "🇮🇷" },
  { code: "Polish", label: "Polski", flag: "🇵🇱" },
  { code: "Portuguese", label: "Português", flag: "🇧🇷" },
  { code: "Punjabi", label: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
  { code: "Quechua", label: "Runasimi", flag: "🇵🇪" },
  { code: "Romanian", label: "Română", flag: "🇷🇴" },
  { code: "Russian", label: "Русский", flag: "🇷🇺" },
  { code: "Samoan", label: "Gagana Samoa", flag: "🇼🇸" },
  { code: "Sanskrit", label: "संस्कृतम्", flag: "🇮🇳" },
  { code: "Scots Gaelic", label: "Gàidhlig", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { code: "Sepedi", label: "Sepedi", flag: "🇿🇦" },
  { code: "Serbian", label: "Српски", flag: "🇷🇸" },
  { code: "Sesotho", label: "Sesotho", flag: "🇱🇸" },
  { code: "Shona", label: "Shona", flag: "🇿🇼" },
  { code: "Sindhi", label: "سنڌي", flag: "🇵🇰" },
  { code: "Sinhala (Sinhalese)", label: "සිංහල", flag: "🇱🇰" },
  { code: "Slovak", label: "Slovenčina", flag: "🇸🇰" },
  { code: "Slovenian", label: "Slovenščina", flag: "🇸🇮" },
  { code: "Somali", label: "Soomaali", flag: "🇸🇴" },
  { code: "Spanish", label: "Español", flag: "🇪🇸" },
  { code: "Sundanese", label: "Basa Sunda", flag: "🇮🇩" },
  { code: "Swahili", label: "Kiswahili", flag: "🇰🇪" },
  { code: "Swedish", label: "Svenska", flag: "🇸🇪" },
  { code: "Tajik", label: "Тоҷикӣ", flag: "🇹🇯" },
  { code: "Tamil", label: "தமிழ்", flag: "🇱🇰" },
  { code: "Tatar", label: "Татар теле", flag: "🇷🇺" },
  { code: "Telugu", label: "తెలుగు", flag: "🇮🇳" },
  { code: "Thai", label: "ภาษาไทย", flag: "🇹🇭" },
  { code: "Tigrinya", label: "ትግርኛ", flag: "🇪🇷" },
  { code: "Tsonga", label: "Xitsonga", flag: "🇿🇦" },
  { code: "Turkish", label: "Türkçe", flag: "🇹🇷" },
  { code: "Turkmen", label: "Türkmen", flag: "🇹🇲" },
  { code: "Twi (Akan)", label: "Twi", flag: "🇬🇭" },
  { code: "Ukrainian", label: "Українська", flag: "🇺🇦" },
  { code: "Urdu", label: "اردو", flag: "🇵🇰" },
  { code: "Uyghur", label: "ئۇيغۇرچە", flag: "🇨🇳" },
  { code: "Uzbek", label: "O'zbek", flag: "🇺🇿" },
  { code: "Vietnamese", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "Welsh", label: "Cymraeg", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿" },
  { code: "Xhosa", label: "isiXhosa", flag: "🇿🇦" },
  { code: "Yiddish", label: "ייִדיש", flag: "🌍" },
  { code: "Yoruba", label: "Yorùbá", flag: "🇳🇬" },
  { code: "Zulu", label: "isiZulu", flag: "🇿🇦" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0e0e11;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #0e0e11;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 24px 80px;
    position: relative;
    overflow: hidden;
  }

  .app::before {
    content: '';
    position: fixed;
    top: -200px;
    left: 50%;
    transform: translateX(-50%);
    width: 700px;
    height: 500px;
    background: radial-gradient(ellipse, rgba(255,180,80,0.07) 0%, transparent 70%);
    pointer-events: none;
  }

  .app::after {
    content: '';
    position: fixed;
    bottom: -100px;
    right: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(120,80,255,0.06) 0%, transparent 70%);
    pointer-events: none;
  }

  .header {
    text-align: center;
    margin-bottom: 48px;
    animation: fadeDown 0.6s ease both;
  }

  .wordmark {
    font-family: 'Playfair Display', serif;
    font-size: 42px;
    font-weight: 600;
    color: #f5f0e8;
    letter-spacing: -1px;
    line-height: 1;
  }

  .wordmark span {
    color: #f0a030;
  }

  .tagline {
    margin-top: 8px;
    font-size: 13px;
    font-weight: 300;
    color: #666;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .card {
    width: 100%;
    max-width: 860px;
    background: #16161a;
    border: 1px solid #2a2a2e;
    border-radius: 20px;
    overflow: hidden;
    animation: fadeUp 0.7s ease 0.1s both;
    box-shadow: 0 40px 80px rgba(0,0,0,0.5);
  }

  .lang-bar {
    display: flex;
    align-items: center;
    background: #111115;
    border-bottom: 1px solid #222226;
    padding: 0 8px;
  }

  .lang-select-wrap {
    flex: 1;
    position: relative;
  }

  .lang-select {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    padding: 18px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    color: #f0f0f0;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  .lang-select option {
    background: #1e1e24;
    color: #f0f0f0;
  }

  .lang-select-wrap::after {
    content: '▾';
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: #555;
    font-size: 12px;
    pointer-events: none;
  }

  .swap-btn {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #1e1e24;
    border: 1px solid #2a2a2e;
    color: #888;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s;
    margin: 0 6px;
  }

  .swap-btn:hover {
    background: #252530;
    color: #f0a030;
    border-color: #f0a030;
    transform: rotate(180deg);
  }

  .panels {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 600px) {
    .panels { grid-template-columns: 1fr; }
    .divider { display: none; }
  }

  .panel {
    position: relative;
    padding: 24px;
    min-height: 260px;
    display: flex;
    flex-direction: column;
  }

  .panel-label {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #444;
    margin-bottom: 12px;
  }

  .divider {
    width: 1px;
    background: #222226;
    margin: 24px 0;
  }

  textarea {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    resize: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 300;
    color: #e8e4dc;
    line-height: 1.7;
    width: 100%;
    min-height: 180px;
  }

  textarea::placeholder {
    color: #333;
  }

  .char-count {
    font-size: 11px;
    color: #333;
    text-align: right;
    margin-top: 12px;
    font-weight: 300;
  }

  .output-text {
    flex: 1;
    font-size: 16px;
    font-weight: 300;
    color: #c8c0b0;
    line-height: 1.7;
    min-height: 180px;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .output-placeholder {
    color: #2a2a2e;
    font-style: italic;
  }

  .footer-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    border-top: 1px solid #1e1e24;
    background: #111115;
  }

  .translate-btn {
    background: #f0a030;
    color: #0e0e11;
    border: none;
    padding: 12px 32px;
    border-radius: 100px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .translate-btn:hover:not(:disabled) {
    background: #e8941a;
    transform: translateY(-1px);
    box-shadow: 0 8px 20px rgba(240,160,48,0.3);
  }

  .translate-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .copy-btn {
    background: transparent;
    border: 1px solid #2a2a2e;
    color: #666;
    padding: 10px 20px;
    border-radius: 100px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .copy-btn:hover:not(:disabled) {
    border-color: #444;
    color: #aaa;
  }

  .copy-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #f0a030;
    animation: pulse 1.2s ease infinite;
  }

  .loading-wrapper {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #555;
    font-size: 13px;
    font-style: italic;
  }

  .error-msg {
    color: #e05555;
    font-size: 13px;
    padding: 8px 14px;
    background: rgba(224,85,85,0.08);
    border: 1px solid rgba(224,85,85,0.15);
    border-radius: 8px;
  }

  .history-section {
    width: 100%;
    max-width: 860px;
    margin-top: 32px;
    animation: fadeUp 0.7s ease 0.3s both;
  }

  .history-title {
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #3a3a44;
    margin-bottom: 12px;
    font-weight: 500;
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .history-item {
    background: #131317;
    border: 1px solid #1e1e24;
    border-radius: 12px;
    padding: 14px 18px;
    display: flex;
    gap: 16px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .history-item:hover {
    border-color: #2a2a2e;
    background: #16161c;
  }

  .history-langs {
    font-size: 11px;
    color: #444;
    white-space: nowrap;
    padding-top: 2px;
  }

  .history-texts {
    flex: 1;
    overflow: hidden;
  }

  .history-source {
    font-size: 13px;
    color: #666;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .history-target {
    font-size: 13px;
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 2px;
  }

  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.7); }
  }
`;

export default function TranslatorApp() {
  const [sourceLang, setSourceLang] = useState("English");
  const [targetLang, setTargetLang] = useState("Spanish");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  const translate = useCallback(async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError("");
    setOutputText("");

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Translate the following text from ${sourceLang} to ${targetLang}. Return ONLY the translated text, no explanations, no labels, no quotation marks.\n\n${inputText}`,
            },
          ],
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const translated = data.content?.[0]?.text?.trim() || "";
      setOutputText(translated);

      setHistory((prev) =>
        [
          { source: inputText, target: translated, from: sourceLang, to: targetLang },
          ...prev,
        ].slice(0, 5)
      );
    } catch (err) {
      setError("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [inputText, sourceLang, targetLang]);

  const swap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const copy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sourceLangObj = LANGUAGES.find((l) => l.code === sourceLang);
  const targetLangObj = LANGUAGES.find((l) => l.code === targetLang);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div className="wordmark">Lin<span>gua</span></div>
          <div className="tagline">AI-Powered Language Translator</div>
        </header>

        <div className="card">
          {/* Language selector bar */}
          <div className="lang-bar">
            <div className="lang-select-wrap">
              <select
                className="lang-select"
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag}  {l.label}
                  </option>
                ))}
              </select>
            </div>

            <button className="swap-btn" onClick={swap} title="Swap languages">
              ⇄
            </button>

            <div className="lang-select-wrap">
              <select
                className="lang-select"
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag}  {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Text panels */}
          <div className="panels">
            <div className="panel">
              <div className="panel-label">Source text</div>
              <textarea
                placeholder="Type something to translate…"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) translate();
                }}
                maxLength={2000}
              />
              <div className="char-count">{inputText.length} / 2000</div>
            </div>

            <div className="divider" />

            <div className="panel">
              <div className="panel-label">Translation</div>
              {loading ? (
                <div className="loading-wrapper">
                  <div className="status-dot" />
                  Translating…
                </div>
              ) : error ? (
                <div className="error-msg">{error}</div>
              ) : (
                <div className={`output-text ${!outputText ? "output-placeholder" : ""}`}>
                  {outputText || `${targetLangObj?.flag} Translation appears here`}
                </div>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <div className="footer-bar">
            <button
              className="copy-btn"
              onClick={copy}
              disabled={!outputText}
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
            <button
              className="translate-btn"
              onClick={translate}
              disabled={!inputText.trim() || loading}
            >
              {loading ? "Translating…" : "Translate →"}
            </button>
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="history-section">
            <div className="history-title">Recent Translations</div>
            <div className="history-list">
              {history.map((item, i) => (
                <div
                  key={i}
                  className="history-item"
                  onClick={() => {
                    setSourceLang(item.from);
                    setTargetLang(item.to);
                    setInputText(item.source);
                    setOutputText(item.target);
                  }}
                >
                  <div className="history-langs">
                    {LANGUAGES.find((l) => l.code === item.from)?.flag} →{" "}
                    {LANGUAGES.find((l) => l.code === item.to)?.flag}
                  </div>
                  <div className="history-texts">
                    <div className="history-source">{item.source}</div>
                    <div className="history-target">{item.target}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
