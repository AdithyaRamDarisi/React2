import { useState } from "react";

function Contact() {

  const [name, setName] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Thank you ${name}! Your message: ${message}`);

    setName("");
    setMessage("");
  };

  return (
    <div className="page">

      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Send Message</button>

      </form>

    </div>
  );
}

export default Contact;