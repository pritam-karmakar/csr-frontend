import { useEffect, useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  moduleName: Yup.string().required("Module Name is required"),
  slug: Yup.string().required("Slug is required"),
  status: Yup.bool().required("Status is required"),
});
const Add = ({ editModal, setEditModal, setReload, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const addToggle = () => {
    setEditModal(!editModal);
  };
  return (
    <Modal isOpen={editModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Module</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            moduleName: data.moduleName,
            slug: data.slug,
            status: data.status,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("admin/update_module", {
              "moduleId": data.moduleId,
              ...values,
            });
            console.log(response);
            if (response.status) {
              toast.success("Module updated successfully");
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
                <Label className="col-form-label">Module Name</Label>
                <Field
                  type="text"
                  name="moduleName"
                  className="form-control"
                  placeholder="Dashboard"
                  onChange={(e) => {
                    setFieldValue("moduleName", e.target.value);
                    // setFieldValue("slug", e.target.value.toLowerCase());
                  }}
                />
                <ErrorMessage
                  className="error-message"
                  name="moduleName"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Slug</Label>
                <Field
                  type="text"
                  name="slug"
                  className="form-control"
                  placeholder="dashboard"
                />
                <ErrorMessage
                  className="error-message"
                  name="slug"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Status</Label>
                <Field
                  name="status"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    console.log(e.target.value);
                    setFieldValue("status", e.target.value);
                  }}
                >
                  <option value="">Select Status</option>
                  <option value={true}>Active</option>
                  <option value={false}>Inactive</option>
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="status"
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
