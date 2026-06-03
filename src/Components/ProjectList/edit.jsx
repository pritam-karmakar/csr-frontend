import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";
import { dateFormatUTC } from "../../utils/utility";
import { DatePicker } from "reactstrap-date-picker";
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

const Edit = ({
  openModal,
  setOpenModal,
  setReload,
  data,
  verticals,
  projectCategory,
  esgsList,
  setprojectDetails,
  implementingPartners
}) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
    setprojectDetails(null);
  };

  // console.log(data);
  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Project</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            projectName: data?.projectName,
            description: data?.description,
            project_categoryId: data?.project_category?.id,
            verticalId: data?.Vertical?.verticalId,
            esgsId: data?.esgsId,
            inception_date: data?.inception_date,
            implementing_partner_id: data?.implementing_partner_id,
            unique_icon:data?.unique_icon
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(
              `csr/project?projectId=${data.projectId}`,
              values
            );
            if (response.status) {
              toast.success("Project updated successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
              setprojectDetails(null);
            } else {
              setFormErrorMessage(response.message);
            }
            // console.log(values)
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => (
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
                    <CustomDropdownWithIcons setFieldValue={setFieldValue} iconValue={data?.unique_icon}/>
                  </div>
                <Field
                  type="text"
                  name="projectName"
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
                  className="form-control"
                />
                <ErrorMessage
                  className="error-message"
                  name="description"
                  component="div"
                />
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
                  <option value="">Select Category</option>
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
                  <option value="">Select Vertical</option>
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
                  <option value="">Select ESG</option>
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
                  value={data?.inception_date}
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
                  <option value="">Select Name</option>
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
export default Edit;
