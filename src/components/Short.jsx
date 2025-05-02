import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateAnswer } from "../redux/answersSlice";
import nextInput from "../logic/nextInput.js";

const Short = ({ index }) => {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
      if (/^\d*$/.test(value)) {
        setInputValue(value);
        dispatch(updateAnswer({ index, value }));
      }
      // if(e.target.value.length === length)
      //   nextInput(e)
    };

  const handleKeyDown = (e) => {
    if (e.key === "Enter")
      nextInput(e);
  };

  return (
    <div className="bg-dark text-white p-4 d-flex flex-column align-items-center justify-content-center">
    <h2>Հարց {index}</h2>
    <input
      type="tel"
      value={inputValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder="Կարճ պատասխան"
      className="form-control mt-3 text-center"
      style={{
        width: '220px',
        height: '48px',
        userSelect: 'none',
        fontSize: '20px',
      }}
    />
  </div>
  
  );
};

export default Short;
