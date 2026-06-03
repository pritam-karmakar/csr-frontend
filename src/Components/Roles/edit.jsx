import { useEffect, useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  roleName: Yup.string().required("Role Name is required"),
  status: Yup.bool().required("Status is required"),
});
const Edit = ({ editModal, setEditModal, setReload, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const addToggle = () => {
    setEditModal(!editModal);
  };
  return (
    <Modal isOpen={editModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Role</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            roleName: data.roleName,
            status: data.status,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("admin/edit_role", {
              "roleId": data.roleId,
              ...values,
            });
            console.log(response);
            if (response.status) {
              toast.success("Role updated successfully");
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
                <Label className="col-form-label">Role Name</Label>
                <Field
                  type="text"
                  name="roleName"
                  className="form-control"
                  placeholder="Admin"
                />
                <ErrorMessage
                  className="error-message"
                  name="roleName"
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
export default Edit;
