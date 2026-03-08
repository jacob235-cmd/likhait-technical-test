import React, { useState } from "react";

interface Props {
  onAdd: (category: string) => void;
  onClose: () => void;
}

export default function CategoryModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState("");

  const overlayStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalStyle: React.CSSProperties = {
    background: "#fff",
    padding: "2rem",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroup: React.CSSProperties = {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.5rem",
  };

  const handleSubmit = () => {
    if (!name.trim()) return;

    onAdd(name);
    setName("");
    onClose();
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Add New Category</h3>

        <input
          type="text"
          placeholder="Enter category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <div style={buttonGroup}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Create</button>
        </div>
      </div>
    </div>
  );
}