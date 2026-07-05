import { useState } from "react";
import "./CopyField.css";

function CopyField({ label, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="copy-field">
      <p className="copy-label">{label}</p>

      <div className="copy-box">
        <input
          type="text"
          value={value}
          readOnly
        />

        <button onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export default CopyField;