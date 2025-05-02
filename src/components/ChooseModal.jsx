import React from "react";

const ChooseModal = () => {
  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content text-center p-4">
          <h5 className="modal-title mb-4">Ընտրեք ստուգման առարկան</h5>
          <div className="d-flex flex-column gap-3">
            <a href="?subject=math" className="btn btn-primary">
              Մաթեմատիկա
            </a>
            <a href="/?subject=history" className="btn btn-secondary">
              Պատմություն
            </a>
            <a href="/?subject=biology" className="btn btn-success">
              Կենսաբանություն
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseModal;
