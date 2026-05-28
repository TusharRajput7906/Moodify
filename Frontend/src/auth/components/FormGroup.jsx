import React from 'react'

const Formgroup = ({
  label,
  placeholder,
  type = "text",
  id,
  name,
  value,
  onChange,
}) => {
  const inputId = id ?? name ?? label;
  const inputName = name ?? label;
  return (
    <div className="form-group">
      <label htmlFor={inputId}>{label}</label>
      <input
        type={type}
        id={inputId}
        name={inputName}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default Formgroup
