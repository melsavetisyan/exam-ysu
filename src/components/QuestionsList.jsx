import React, { Children } from 'react';

const QuestionsList = ({ posts, children }) => {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="border p-4 bg-light rounded df">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionsList;
