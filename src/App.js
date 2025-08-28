import { useState } from "react";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (firstName.trim() && lastName.trim()) {
      setFullName(`${firstName} ${lastName}`);
    }
  };

  return (
    <div style={{ marginLeft: "40px", marginTop: "40px" }}>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit}>
        {/* First Name Row */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "inline-block",
              width: "100px",
              fontWeight: "bold",
            }}
          >
            First Name:
          </label>
          <input
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            style={{
              width: "300px",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>

        {/* Last Name Row */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "inline-block",
              width: "100px",
              fontWeight: "bold",
            }}
          >
            Last Name:
          </label>
          <input
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            style={{
              width: "300px",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

     

      {/* Full Name only after submit */}
      {fullName && <h3>Full Name: {fullName}</h3>}
    </div>
  );
}

export default App;
