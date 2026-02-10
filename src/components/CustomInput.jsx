import styled from "styled-components";

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
  width: 100%;
  /* Не забудь добавить $size={size} в вызов этого компонента ниже! */
  font-size: ${(props) => {
    const sizes = {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "20px",
    };
    return sizes[props.$size] || "16px";
  }};
`;
const InputControl = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: ${(props) => (props.$variant === "unstyled" ? "0" : "10px 15px")};
  background-color: ${(props) => {
    if (props.$variant === "filled") return "rgba(255, 255, 255, 0.2)";
    if (props.$variant === "unstyled") return "transparent";
    return "rgba(255, 255, 255, 0.1)";
  }};
  border: ${(props) => (props.$variant === "unstyled" ? "none" : "2px solid")};
  border-color: ${(props) =>
    props.$error ? "#ff6b6b" : "rgba(255, 255, 255, 0.2)"};
  border-radius: ${(props) => {
    if (props.$radius === "xs") return "2px";
    if (props.$radius === "md") return "8px";
    if (props.$radius === "xl") return "100px";
    return "20px";
  }};

  &:focus-within {
    border-color: #667eea;
  }
`;
const Iconwrapper = styled.div`
  display: block;
  color: white;
  margin-bottom: 5px;
  font-size: inherit;
`;
const StyledInput = styled.input`
  width: 100%;
  padding: ${(props) => (props.$variant === "unstyled" ? "0" : "10px 15px")};
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: inherit;
  border: 0;
  outline: 2px solid ${(props) => (props.$error ? "#ff6b6b" : "transparent")};
  background-color: ${(props) => {
    if (props.$variant === "filled") return "green";
    if (props.$variant === "unstyled") return "red";
    return "transparent";
  }};

  border-radius: ${(props) => {
    if (props.$radius === "xs") return "2px";
    if (props.$radius === "md") return "8px";
    if (props.$radius === "xl") return "100px";
    return "20px";
  }};

  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Label = styled.label`
  display: block;
  color: white;
  margin-bottom: 5px;
  font-size: inherit;
`;
const IconPart = styled.span`
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
`;
const Description = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 1em;
  margin-bottom: 5px;
`;

export const CustomInput = ({
  label,
  variant,
  icon,
  description,
  error,
  size = "md",
  radius,
  children,
  ...props
}) => {
  const iconContent = icon || "@";
  return (
    <InputWrapper>
      {label && (
        <Label $size={size}>
          {label}
          {props.required && <span style={{ color: "red" }}>*</span>}
        </Label>
      )}
      {description && <Description>{description}</Description>}

      {children ? (
        <div
          style={{
            display: "flex",
            gap: "15px",
            color: "white",
            padding: "10px 0",
          }}
        >
          {children}
        </div>
      ) : (
        <InputControl $variant={variant} $icon={icon} $size={size} {...props}>
          {icon && <IconPart>{iconContent}</IconPart>}
          <StyledInput {...props} />
        </InputControl>
      )}

      {error && (
        <div
          style={{ color: "#ff6b6b", fontSize: "inherit", marginTop: "4px" }}
        >
          {error}
        </div>
      )}
    </InputWrapper>
  );
};
