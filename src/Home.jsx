import React, { useState } from "react";
import { Stack, TextField, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  const [details, setDetails] = useState({
    email: "",
    title: "",
    description: "",

  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  // Validate form
  const isFormValid = () => {
    return details.email.trim() && details.title.trim() && details.description.trim();
  };

  // Send data to backend
  const createTicket = async () => {
    if (!isFormValid()) return alert("Please fill all fields");

    setIsSubmitting(true);

    try {
     const res = await fetch("http://localhost:4000/api/tickets/create", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(details),
});


      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      console.log("Ticket created:", data);
      alert("✅ Ticket submitted successfully!");
      setDetails({ email: "", title: "", description: "" });
    } catch (err) {
      console.error("Error creating ticket:", err);
      alert("❌ Error creating ticket. Check backend server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        padding: 24,
        gap: "5%",
        height: "65%",
        width: "25%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(85, 81, 78, 0)",
        border: "1px solid rgba(252, 252, 253, 0.94)",
        borderTopLeftRadius: "100px",
        borderBottomRightRadius: "100px",
        borderColor:"rgba(19, 18, 18, 0.69)",
        backgroundColor:"rgba(80, 36, 97, 0.69)",
        
        boxShadow: "0 8px 32px 0 rgba(78, 74, 74, 0.69)",
      }}
    >
      <h1 style={{ color: "rgba(75, 72, 70, 0.97)" }}>SUPPORT DESK</h1>

      <Stack spacing={2} width={"80%"}>
        <TextField
          name="email"
          label="EMAIL"
          value={details.email}
          onChange={handleChange}
          type="email"
          style={{ backgroundColor: "white", color: "rgba(75, 72, 70, 0.79)" }}
        />
        <TextField
          name="title"
          label="TITLE"
          value={details.title}
          onChange={handleChange}
          type="text"
          style={{ backgroundColor: "white", color: "rgba(75, 72, 70, 0.79)" }}
        />
        <TextField 
          name="description"
          label="DESCRIPTION"
          value={details.description}
          onChange={handleChange}
          type="text"
          style={{ backgroundColor: "white", color: "rgba(75, 72, 70, 0.79)" }}
        />
        

        <Button
          style={{
            backgroundColor: "white",
            color: "rgba(75, 72, 70, 0.79)",
            borderRadius: "100px",
          }}
          variant="contained"
          color="secondary"
          onClick={createTicket}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "SEND TICKET"}
        </Button>

        <Button
          style={{
            backgroundColor: "white",
            color: "rgba(75, 72, 70, 0.79)",
            marginTop: "8%",
            width: "100%",
            borderRadius: "100px",
          }}
          variant="contained"
          color="secondary"
          component={Link}
          to="/viewtable"
        >
          VIEW TABLE
        </Button>
      </Stack>
    </div>
  );
}