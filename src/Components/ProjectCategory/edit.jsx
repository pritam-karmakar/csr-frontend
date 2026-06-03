import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  name: Yup.string().required("Category Name is required"),
  varticals_id: Yup.string().required("Verticals Name is required"),
});

const Edit = ({ openModal, setOpenModal, setReload, verticals, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };
  console.log(data);

  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Project Category</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ name: data.name, varticals_id: data.varticals_id }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(
              `csr/project_category/${data.id}`,
              values
            );
            console.log(response);
            if (response.status) {
              toast.success("Project Category updated successfully.");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else {
              setFormErrorMessage(response.message);
            }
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
                <Label className="col-form-label">Category Name</Label>
                <Field name="name" type="text" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="name"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Verticals Name</Label>
                <Field
                  name="varticals_id"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("varticals_id", e.target.value);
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
                  name="varticals_id"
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
