import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateAnswer } from '../redux/answersSlice.js';
import nextInput from '../logic/nextInput.js';

const Select = ({ index }) => {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState('');

  const updateValue = (newValue) => {
    setSelected(newValue);
    dispatch(updateAnswer({ index, value: newValue }));
  };

  const handleSelect = (value) => {
    const isSame = selected === value;
    const newValue = isSame ? '' : value;
    updateValue(newValue);
  };
  const handleKeyDown = (e) => {
    if(e.key === "0")
      nextInput(e)
  };
  const handleChange = (e) => {
    const value = e.target.value;
    if (['1', '2', '3', '4', ''].includes(value)) {
      updateValue(value);
      if(value != '')
        setTimeout(()=> nextInput(e), 100)
    }
  };
  return (
    <div className="bg-dark text-white p-4">
      <h2 className="text-center">Հարց {index}</h2>
      <div className="d-flex justify-content-center gap-3 mt-4">
        {[1, 2, 3, 4].map((label) => (
          <div
            key={label}
            onClick={() => handleSelect(label.toString())}
            className={`d-flex align-items-center justify-content-center border rounded-3 cursor-pointer ${
              selected === label.toString() ? 'bg-primary text-white' : 'border-secondary'
            }`}
            style={{ width: '48px', height: '48px', userSelect: 'none' }}
          >
            {label}
          </div>
        ))}
      </div>
      <input
        type="tel"
        value={selected}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="form-control mt-3 text-center mx-auto"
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

export default Select;
