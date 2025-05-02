import React, { useState, useEffect } from 'react';
import RadioButtons from './RadioButtons.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { updateAnswer } from '../redux/answersSlice.js';

const Bucket = ({ index }) => {
    const dispatch = useDispatch();
    const [selectedLocalAnswers, setselectedLocalAnswers] = useState({
        1: "Չ",
        2: "Չ",
        3: "Չ",
        4: "Չ",
        5: "Չ",
        6: "Չ",
    });
    
    useEffect(() => {
        dispatch(updateAnswer({ index, value: selectedLocalAnswers }));
    }, []);

    const handleChange = (questionIndex, value) => {
        const newAnswers = {
            ...selectedLocalAnswers,
            [questionIndex]: value,
        };
    
        setselectedLocalAnswers(newAnswers);
        dispatch(updateAnswer({ index, value: newAnswers }));
    };

    return (
        <div className="bg-dark text-white p-4">
        <h2 className="mb-4 text-center">Փունջ {index}</h2>
        <div className="d-flex justify-content-center gap-3">
          {[1, 2, 3, 4, 5, 6].map((questionIndex) => (
            <div key={questionIndex}>
              <RadioButtons
                name={`question-${index}-${questionIndex}`}
                onChange={(value) => handleChange(questionIndex, value)}
                index={questionIndex}
              />
            </div>
          ))}
        </div>
      </div>
    );
};

export default Bucket;
