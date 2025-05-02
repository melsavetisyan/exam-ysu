import React from 'react';

const Modal = ({ number, onClose, onReset }) => {
  return (
    <div className="modal fade show" tabIndex="-1" style={{ display: 'block' }} aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">Արդյունքում հավաքեեեեեց</h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={onClose}>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <h3>{number} միավոր</h3>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-primary" onClick={onClose}>Վերանայել</button>
            <button type="button" className="btn btn-danger" onClick={onReset}>Առաջ</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
