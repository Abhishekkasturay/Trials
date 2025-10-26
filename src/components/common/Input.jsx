import React, { forwardRef } from "react";
import "../../styles/Input.css";

const Input = forwardRef(
  (
    {
      label,
      type = "text",
      placeholder,
      error,
      icon,
      required = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className="input-wrapper">
        {label && (
          <label className="input-label">
            {label} {required && <span className="required">*</span>}
          </label>
        )}
        <div className="input-container">
          {icon && <span className="input-icon">{icon}</span>}
          <input
            ref={ref}
            type={type}
            placeholder={placeholder}
            className={`input ${error ? "input-error" : ""} ${
              icon ? "input-with-icon" : ""
            }`}
            {...props}
          />
        </div>
        {error && <span className="error-message">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
