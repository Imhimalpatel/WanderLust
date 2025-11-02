// const InputField = ({ label, type = "text", name, value, onChange }) => (
//   <div className="mb-4">
//     <label className="block mb-1 font-medium text-gray-700">{label}</label>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
//       required
//     />
//   </div>
// );

// export default InputField;



const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  required = true,
  disabled = false,
}) => {
  const id = `input-${name}`;

  return (
    <div className="mb-4 w-full">
      {/* Label */}
      <label
        htmlFor={id}
        className="block mb-2 font-medium text-gray-700 text-[clamp(0.9rem,1.5vw,1rem)]"
      >
        {label}
      </label>

      {/* Input */}
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg text-[clamp(0.9rem,1.5vw,1rem)]
                   focus:outline-none focus:ring-2 focus:ring-teal-500 transition disabled:bg-gray-100"
      />
    </div>
  );
};

export default InputField;
