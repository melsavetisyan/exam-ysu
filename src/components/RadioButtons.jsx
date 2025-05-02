import { useState } from "react";

const RadioButtons = ({ name, onChange, index }) => {
  const [selected, setSelected] = useState(null);

  const handleChange = (e) => {
    setSelected(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="d-flex flex-column gap-3 align-items-center">
      <h5 className="text-center mb-2">{index}</h5>
      <div className="d-flex justify-content-between w-100 flex-column gap-3" style={{ flex: "1 0 13%" }}>
        {["Ճ", "Ս", "Չ"].map((label, idx) => (
          <label key={idx} className="cursor-pointer" >
            <input
              type="radio"
              name={name}
              value={label}
              onChange={handleChange}
              className="d-none"
            />
            <div
              className={`d-flex align-items-center justify-content-center border rounded-3 p-2 ${selected === label ? 'bg-primary text-white' : 'border-secondary'}`}
              style={{ 
                width: '10vw', 
                height: '10vw', 
                maxWidth: '50px',
                maxHeight: '50px'
              }}
            >
              {label}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RadioButtons;
