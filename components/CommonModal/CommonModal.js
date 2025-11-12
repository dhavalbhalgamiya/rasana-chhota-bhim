import React from "react";
import ModalClose from "icons/ModalCLose";

const CommonModal = ({ modalToggle }) => {
  return (
    <div className="modal-dialog">
      <button className="modal-close" onClick={modalToggle}>
        <ModalClose />
      </button>
      <h2 className="c-tx-white text-center din-alter-font modal-text">
        Hello, Ayush Kandoi! You already Completed Quizz Please Wait for Result
      </h2>
      <h3 className="c-tx-white din-alter-font modal-text-second">
        Tap to Continue
      </h3>
      <button className={`custom-button modal-button py-2  mt-10`}>
        Continue
      </button>
    </div>
  );
};

export default CommonModal;
