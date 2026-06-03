import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";
import CustomDropdownWithIcons from "./customDropdown";
const validationSchema = Yup.object({
  projectName: Yup.string().required("Project Name is required"),
  description: Yup.string().required("Description is required"),
  esgsId: Yup.string().required("ESG is required"),
  project_categoryId: Yup.string().required("Project Category is required"),
  verticalId: Yup.string().required("Vertical Name is required"),
  inception_date: Yup.date().required("Inception Date is required"),
  implementing_partner_id: Yup.string().required(
    "Implementing Partner is required"
  ),
});

const Add = ({
  addModal,
  setAddModal,
  setReload,
  verticals,
  projectCategory,
  esgsList,
  implementingPartners
}) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setAddModal(!addModal);
  };
// console.log(implementingPartners)
  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Project</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            projectName: "",
            description: "",
            project_categoryId: "",
            verticalId: "",
            esgsId: "",
            inception_date: "",
            implementing_partner_id: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("csr/project", values);
            console.log(response);
            if (response.status) {
              toast.success("Project added successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else {
              setFormErrorMessage(response.message);
            }
            // console.log(values);
          }}
        >
          {({ isSubmitting, setFieldValue }) => (
            <FormikForm>
              {formErrorMessage != null && (
                <Alerts attrAlert={{ color: "danger dark" }}>
                  {formErrorMessage}
                </Alerts>
              )}
              <FormGroup>
                <Label className="col-form-label">Project Name</Label>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    <CustomDropdownWithIcons setFieldValue={setFieldValue} />
                  </div>
                  <Field
                    type="text"
                    name="projectName"
                    placeholder="ex. women empowerment"
                    className="form-control"
                  />
                </div>
                <ErrorMessage
                  className="error-message"
                  name="projectName"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Description</Label>
                <Field
                  type="textarea"
                  name="description"
                  placeholder="women by offering free education, entrepreneurship..."
                  className="form-control"
                />
                <ErrorMessage
                  className="error-message"
                  name="description"
                  component="div"/>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Project Category</Label>
                <Field
                  name="project_categoryId"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("project_categoryId", e.target.value);
                  }}
                >
                  <option value="">Select Category...</option>
                  {projectCategory.map((row, index) => (
                    <option key={index} value={row.id}>
                      {row.name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="project_categoryId"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Vertical Name</Label>
                <Field
                  name="verticalId"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("verticalId", e.target.value);
                  }}
                >
                  <option value="">Select Vertical...</option>
                  {verticals.map((row, index) => (
                    <option key={index} value={row.verticalId}>
                      {row.verticalName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="verticalId"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">ESG</Label>
                <Field
                  name="esgsId"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("esgsId", e.target.value);
                  }}
                >
                  <option value="">Select ESG...</option>
                  {esgsList.map((row, index) => (
                    <option key={index} value={row.esgsId}>
                      {row.name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="esgsId"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Inception Date</Label>
                <DatePicker
                  name="inception_date"
                  placeholder="dd/mm/yyyy"
                  // onChange= {(v,f) => handleChange(v, f)}
                  onChange={(v, f) =>
                    setFieldValue("inception_date", dateFormatUTC(v))
                  }
                />
                <ErrorMessage
                  className="error-message"
                  name="inception_date"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">
                  Implementing Partner Name
                </Label>
                <Field
                  name="implementing_partner_id"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("implementing_partner_id", e.target.value);
                  }}
                >
                  <option value="">Select Name...</option>
                  {implementingPartners.map((row, index) => (
                    <option key={index} value={row.id}>
                      {row.name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="implementing_partner_id"
                  component="div"
                />
              </FormGroup>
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
export default Add;
