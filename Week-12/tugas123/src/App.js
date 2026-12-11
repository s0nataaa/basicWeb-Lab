import { useState } from "react";
import "./styles.css";

function App() {
  const [contact, setContact] = useState({
    fName: "",
    lName: "",
    email: ""
  });

  const [submitted, setSubmitted] = useState({
    fName: "",
    lName: "",
    email: ""
  });

  function handleChange(event) {
    const { value, name } = event.target;

    setContact((prevValue) => {
      return {
        ...prevValue,
        [name]: value
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(contact);
  }

  return (
    <div className="container">
      <h1>
        Hello {submitted.fName} {submitted.lName}
      </h1>
      <p>{submitted.email}</p>

      <form onSubmit={handleSubmit}>
        <input
          name="fName"
          onChange={handleChange}
          type="text"
          placeholder="First Name"
          value={contact.fName}
        />
        <input
          name="lName"
          onChange={handleChange}
          type="text"
          placeholder="Last Name"
          value={contact.lName}
        />
        <input
          name="email"
          onChange={handleChange}
          type="email"
          placeholder="Email"
          value={contact.email}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;