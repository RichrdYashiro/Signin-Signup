import { Link } from "react-router-dom";
import { CustomInput } from "./CustomInput";
import { useState } from "react";

export default function Signin({ onSubmit }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <CustomInput
          radius="sm"
          type="email"
          name="email"
          label="adsad"
          size="xs"
          required
          error="dsffdsfssfdsdffsdsdf"
          value={formData.email}
          onChange={handleChange}
          placeholder="Username"
        />

        <CustomInput
          type="password"
          name="password"
          size="xl"
          label="adsad"
          required
          value={formData.password}
          onChange={handleChange}
          placeholder="password"
        />

        <button type="submit">Sign in</button>
      </form>

      <Link to="/signup">Sign up!</Link>
    </>
  );
}
