import { useState } from "react";
import {
  Col,
  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
} from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";

// const validationSchema = Yup.object({
//   stakeholder: Yup.string().required("Stakeholder Name is required"),
//   materialRisk: Yup.string().required("Material Risk is required"),
//   responsibility: Yup.string().required("Responsibility is required"),
//   stakeHolderGroupTypeName: Yup.string().required("stakeHolder Type is required"),
//   frequency: Yup.string().required("Frequency is required"),
// });

const View = ({ openModal, setOpenModal, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };
  console.log(data);

  return (
    <Modal isOpen={openModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Stakeholder Details</ModalHeader>
      <ModalBody>
        {/* <Formik
        //   initialValues={{stakeholderDetailsId:data.stakeholderDetailsId, stakeholder: data.stakeholder, materialRisk: data.materialRisk, responsibility: data.responsibility,stakeHolderGroupTypeName:data.stakeHolderGroupTypeName,frequency:data.frequency }}
        //   validationSchema={validationSchema}
        //   onSubmit={async (values, { setSubmitting }) => {
        //     setFormErrorMessage(null);
        //     const response = await axiosInstance.put("csr/stakeholder", values);
        //     if (response.status) {
        //       addToggle();
        //       const n = Math.random(0, 999);
        //       setReload(n)
        //     } else {
        //       setFormErrorMessage(response.message);
        //     }
        //   }}
        > */}
        {/* {({ isSubmitting, values, setFieldValue }) => (
            <FormikForm>
              {formErrorMessage != null && (
                <Alerts attrAlert={{ color: "danger dark" }}>
                  {formErrorMessage}
                </Alerts>
              )}
              <FormGroup>
                <Label className="col-form-label">Stakeholder Name</Label>
                
                <div  className="col-form-label">{data.stakeholder}</div>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Material Risk</Label>
                <div  className="col-form-label">{data.materialRisk}</div>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Responsibility</Label>
                <div  className="col-form-label">{data.responsibility}</div>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">StakeHolder Type</Label>
                <div  className="col-form-label">{data.stakeHolderGroupTypeName}</div>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Frequency</Label>
                <div  className="col-form-label">{data.frequency}</div>
              </FormGroup> */}
        {/* <FormGroup>
                <Label className="col-form-label">No. of Meeting</Label>
                <div  className="col-form-label">{data.noOfMeeting}</div>
              </FormGroup> */}
        {/* <div>
                <button
                  type="submit"
                  className="d-block pull-right mt-2 btn btn-primary"
                  disabled={isSubmitting}
                >
                  Submit
                </button>
              </div> */}
        {/* </FormikForm>
          )} */}
        <Row>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
                Stakeholder Name
              </div>
              <div className="text-dark font-weight-bold">
                {data.stakeholder || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
                Material Risk
              </div>
              <div className="text-dark font-weight-bold">
                {data.materialRisk || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
                Responsibility
              </div>
              <div className="text-dark font-weight-bold">
                {data.responsibility || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
                StakeHolder Type
              </div>
              <div className="text-dark font-weight-bold">
                {data.stakeHolderGroupTypeName || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
                Frequency
              </div>
              <div className="text-dark font-weight-bold">
                {data.frequency || "N/A"}
              </div>
            </div>
          </Col>
        </Row>
        {/* </Formik> */}
      </ModalBody>
    </Modal>
  );
};
export default View;
