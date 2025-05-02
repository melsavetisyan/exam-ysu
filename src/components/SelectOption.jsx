import React from "react";

const SelectOption = ({ selected, setSelected }) => {

  const handleSelect = (label) => {
    setSelected(label);
    console.log(label);
  };

  const options = ["1", "2"];

  return (
    <div className="d-flex gap-2">
      {options.map((label) => (
        <div
          key={label}
          onClick={() => handleSelect(label)}
          className={`d-flex align-items-center justify-content-center border rounded-3 cursor-pointer ${
            selected === label ? "bg-primary text-white" : "border-secondary"
          }`}
          style={{ width: "48px", height: "48px", userSelect: "none" }}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

export default SelectOption;