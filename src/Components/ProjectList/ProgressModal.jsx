import { useState, useEffect } from "react";
import { Modal, ModalBody, ModalHeader } from "reactstrap";

const ProgressModal = ({
  openProgressModal,
  setOpenProgressModal,
  progress,
  setProgress,
  status,
}) => {
  const progressToggle = () => {
    setOpenProgressModal(!openProgressModal);
    setProgress(0);
  };

  return (
    <Modal
      isOpen={openProgressModal}
      toggle={progressToggle}
      size="md"
      centered
    >
      <ModalHeader toggle={progressToggle}>Process Data</ModalHeader>
      <ModalBody>
        <div className="progress-modal__content">
          <div className="progress-modal__container">
            <div className="progress-modal__progress-wrapper">
              <div className="progress-modal__progress">
                <div
                  className="progress-modal__progress-bar"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="progress-modal__percentage">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="progress-modal__text-container">
              <p className="progress-modal__text progress-modal__text--active">
                {status}
              </p>
            </div>
          </div>
        </div>
      </ModalBody>
      {/* </Dialog> */}
    </Modal>
  );
};

export default ProgressModal;
