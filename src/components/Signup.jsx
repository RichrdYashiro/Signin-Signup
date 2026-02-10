import { CustomInput } from "./CustomInput";
import { useState } from "react";
export default function Signup({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    nickname: "",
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
          type="name"
          radius="xs"
          name="name"
          label="adsad"
          size="sm"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="name"
          variant="filled"
        />

        <CustomInput
          radius="xs"
          type="text"
          name="nickname"
          size="sm"
          icon="@!"
          required
          value={formData.nickname}
          onChange={handleChange}
          placeholder="nickname"
        />

        <CustomInput
          radius="xs"
          type="password"
          name="password"
          label="adsad"
          size="sm"
          required
          value={formData.password}
          onChange={handleChange}
          variant="unstyled"
          placeholder="password"
        />
        <CustomInput label="Выберите пол" size="md">
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === "male"}
              onChange={handleChange}
            />
            Мужской
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === "female"}
              onChange={handleChange}
            />
            Женский
          </label>
        </CustomInput>
        <CustomInput
          radius="xl"
          type="email"
          name="email"
          label="adsad"
          size="xl"
          required
          error="dsffdsfssfdsdffsdsdf"
          value={formData.email}
          onChange={handleChange}
          placeholder="Username"
        />

        <CustomInput
          radius="xs"
          type="password"
          name="password-repeat"
          label="Повтор пароля"
          size="sm"
          required
          value={formData.password}
          onChange={handleChange}
          placeholder="password repeat"
        />

        <button type="submit">Sign in</button>
      </form>
    </>
  );
}
