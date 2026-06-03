import React from "react";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import { Image } from "../../AbstractElements";

function ImageModal({
  setImageModal,
  imageModal,
  setSelectedImg,
  selectedImg,
}) {
  const imgToggle = () => {
    setSelectedImg(null);
    setImageModal(!imageModal);
  };
  return (
    <Modal
      isOpen={imageModal}
      toggle={imgToggle}
      size="lg"
      style={{ maxWidth: "60%", width: "auto", height: "auto" }}
      
    >
      <ModalHeader toggle={imgToggle} className="justify-content-center">
        <h5 className="modal-title">Project Image</h5>
      </ModalHeader>
      <ModalBody
        className="d-flex justify-content-center align-items-center"
        style={{ height: "60vh" }}
      >
        <Image
          attrImage={{
            className: "img-fluid",
            src: selectedImg,
            alt: "",
            style: {
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            },
          }}
        />
      </ModalBody>
      <ModalFooter>
        <Button color="danger" onClick={imgToggle}>
          Close
        </Button>{" "}
        {/* Close button */}
      </ModalFooter>
    </Modal>
  );
}
export default ImageModal;
