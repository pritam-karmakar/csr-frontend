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
import { toast } from "react-toastify";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";

const validationSchema = Yup.object({
  member_name: Yup.string().required("Member Name is required"),
  caste: Yup.string().required("Caste is required"),
  president_secretary: Yup.string().required("President/Secretary is required"),
  husband_name: Yup.string().required("Husband Name is required"),
  aadhaar_no: Yup.number()
    .typeError("Aadhaar Number must be a valid number")
    .integer("Aadhaar Number must be an integer")
    .min(100000000000, 'Aadhaar number must be exactly 12 digits long')
    .max(999999999999, 'Aadhaar number must be exactly 12 digits long')
    .required("Aadhaar Number is required"),
    contact_no: Yup.number()
    .typeError("Contact Number must be a valid number")
    .integer("Contact Number must be an integer")
    .min(1000000000, "Contact Number must be exactly 10 digits long")
    .max(9999999999, 'Contact number must be exactly 10 digits long')
    .required("Contact Number is required"),
  bank: Yup.string().required("Bank Name is required"),
  account_no: Yup.number()
    .typeError("Account Number must be a valid number")
    .integer("Account Number must be an integer")
    .min(100000000, "Account Number must be at least 9 digits")
    .required("Account Number is required"),
  coordinator_promoter: Yup.string()
    .min(3, "Coordinator or Promoter name must be at least 3 characters long")
    .required("Coordinator or Promoter Name is required"),
});

const AddShgMember = ({ addModal, setAddModal, setReload, shgId }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const casteOptions = ["GN", "SC", "ST", "OBC"];
  const addToggle = () => {
    setAddModal(!addModal);
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Add SHG Member</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            member_name: "",
            caste: "",
            president_secretary: "",
            husband_name: "",
            aadhaar_no: "",
            contact_no: "",
            aadhaar_no: "",
            bank: "",
            account_no: "",
            coordinator_promoter: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post(
              "csr/add_new_shg_members",
              {
                "shg_id": shgId,
                ...values,
              }
            );
            if (response.status) {
              toast.success("SHG Member added successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else {
              setFormErrorMessage(response.message);
            }
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <FormikForm>
              {formErrorMessage != null && (
                <Alerts attrAlert={{ color: "danger dark" }}>
                  {formErrorMessage}
                </Alerts>
              )}
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Member Name</Label>
                    <Field
                      name="member_name"
                      type="textarea"
                      className="form-control"
                    ></Field>
                    <ErrorMessage
                      className="error-message"
                      name="member_name"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Caste</Label>
                    <Field as="select" name="caste" className="form-control">
                      <option value="">Select Caste</option>
                      {casteOptions.map((row, index) => (
                        <option key={index} value={row}>
                          {row}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      className="error-message"
                      name="caste"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">
                      President or Secretary
                    </Label>
                    <Field
                      as="select"
                      name="president_secretary"
                      className="form-control"
                    >
                      <option value="">Select President/Secretary</option>
                      <option value={"President"}>President</option>
                      <option value={"Secretary"}>Secretary</option>
                    </Field>
                    <ErrorMessage
                      className="error-message"
                      name="president_secretary"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Husband Name</Label>
                    <Field
                      name="husband_name"
                      type="textarea"
                      className="form-control"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="husband_name"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Aadhaar Number</Label>
                    <Field
                      name="aadhaar_no"
                      type="number"
                      className="form-control"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="aadhaar_no"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Contact Number</Label>
                    <Field
                      name="contact_no"
                      type="number"
                      className="form-control"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="contact_no"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Bank Name</Label>
                    <Field
                      name="bank"
                      type="textarea"
                      className="form-control"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="bank"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Account Number</Label>
                    <Field
                      name="account_no"
                      type="number"
                      className="form-control"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="account_no"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
              <FormGroup>
                <Label className="col-form-label">
                  Coordinator or Promoter name
                </Label>
                <Field
                  name="coordinator_promoter"
                  type="textarea"
                  className="form-control"
                />
                <ErrorMessage
                  className="error-message"
                  name="coordinator_promoter"
                  component="div"
                />
              </FormGroup>
              
              </Col>
              </Row>
              <div>
                <button
                  type="submit"
                  className="d-block pull-right mt-2 btn btn-primary"
                  disabled={isSubmitting}
                >
                  Submit
                </button>
              </div>
            </FormikForm>
          )}
        </Formik>
      </ModalBody>
    </Modal>
  );
};
export default AddShgMember;
