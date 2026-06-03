import { useState } from "react";
import { Col, FormGroup, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";

// const validationSchema = Yup.object({
//   stakeholderDetailsId: Yup.string().required("Stakeholder Name is required"),
//   title: Yup.string().required("Title is required"),
//   details: Yup.string().required("Details is required"),
//   dateHeldOn: Yup.date().required("Date is required"),
// });
// const handleChange =(value, formattedValue) => {
//     console.log(value,formattedValue);

//   }
const View = ({ openModal, setOpenModal, setReload, stakeholderList,data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const today = new Date();
  const [loading, setLoading] = useState(false);
  const [meetingDetails, setMeetingDetails] = useState([]);
  const [selectedStakeholderId, setSelectedStakeholderId] = useState(null);
  const [hasStakeholderId, setHasStakeholderId] = useState(false);
  const addToggle = () => {
    setOpenModal(!openModal);
  };
  const onChangeHandle = async (stakeholderDetailsId) => {
    setSelectedStakeholderId(stakeholderDetailsId);
    setHasStakeholderId(true);
    setLoading(true);
    const response = await axiosInstance.get(
      `csr/GetStakeholderMeetingsFrequncy/${stakeholderDetailsId}`
    );
    console.log(response);
    if (response.status) {
      setMeetingDetails(response.data);
    } else {
      setFormErrorMessage(response.message);
    }
    setLoading(false);
  };
  console.log(data);
  
  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>View Meeting Details</ModalHeader>
      <ModalBody>
        {/* <Formik
        //   initialValues={{
        //     stakeholderDetailsId: data.stakeholderDetailsId,
        //     title: data.title,
        //     details: data.details,
        //     dateHeldOn: data.dateHeldOn,
        //   }}
        //   validationSchema={validationSchema}
        //   onSubmit={async (values, { setSubmitting }) => {
        //     setFormErrorMessage(null);
        //     const response = await axiosInstance.put(
        //       `csr/updateAddStakeholderMeetings/${data.Id}`,
        //       values
        //     );
        //     console.log(response);
        //     if (response.status) {
        //       addToggle();
        //       const n = Math.random(0, 999);
        //       setReload(n);
        //     } else {
        //       setFormErrorMessage(response.message);
        //     }
        //   }}
        > */}
          {/* {({ isSubmitting, setFieldValue }) => (
            <FormikForm>
              {formErrorMessage != null && (
                <Alerts attrAlert={{ color: "danger dark" }}>
                  {formErrorMessage}
                </Alerts>
              )}
              <FormGroup>
                <Label className="col-form-label">Stakeholder Name</Label>
                <div>{data.stakeholderName}</div>
                <ErrorMessage
                  className="error-message"
                  name="stakeholderDetailsId"
                  component="div"
                />
              </FormGroup>
              {hasStakeholderId && selectedStakeholderId ? (
                <div>
                  <Label className="col-form-label">Total Meeting </Label>
                  {loading ? (
                    <div>loading...</div>
                  ) : meetingDetails ? (
                    <div>{meetingDetails.length}</div>
                  ) : null}
                </div>
              ) : null}
              
              <FormGroup>
                <Label className="col-form-label">Title</Label>
                <div>{data.title}</div>
                <ErrorMessage
                  className="error-message"
                  name="title"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Details</Label>
              <p>{data.details}</p>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Date</Label>
                <div>{dateFormatUTC(data.dateHeldOn)}</div>
              </FormGroup>
            </FormikForm>
          )}
        </Formik> */}
        <Row>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
              Stakeholder Name
              </div>
              <div className="text-dark font-weight-bold">
                {data.stakeholderName || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
              Title
              </div>
              <div className="text-dark font-weight-bold">
                {data.title || "N/A"}
              </div>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
              Date
              </div>
              <div className="text-dark font-weight-bold">
                {dateFormatUTC(data.dateHeldOn) || "N/A"}
              </div>
            </div>
          </Col>
          <Col className="mb-3">
            <div className="border rounded p-2 h-100 d-flex flex-column justify-content-start bg-white shadow-sm">
              <div className="text-muted small font-weight-bold mb-1">
              Details
              </div>
              <div className="text-dark font-weight-bold">
                {data.details || "N/A"}
              </div>
            </div>
          </Col>
        </Row>
      </ModalBody>
    </Modal>
  );
};
export default View;
