import { useEffect, useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  email: Yup.string()
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Email must be in the format abc@abc.com"
    )
    .required("Email is required"),
  roleId: Yup.string().required("Role is required"),
});
const Edit = ({ editModal, setEditModal, setReload, roles, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const addToggle = () => {
    setEditModal(!editModal);
  };
  return (
    <Modal isOpen={editModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit User</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            roleId: data.roleId,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("admin/edit_user", {
              "userId": data.userId,
              ...values,
            });
            console.log(response);
            if (response.status) {
              toast.success("User updated successfully");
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
              {/* {hasStakeholderId && selectedStakeholderId ? (
                <StakeholderDetails userDetails={userDetails} loading={loading}/>
              ) : null} */}
              <FormGroup>
                <Label className="col-form-label">First Name</Label>
                <Field
                  type="text"
                  name="firstName"
                  className="form-control"
                  placeholder="John"
                />
                <ErrorMessage
                  className="error-message"
                  name="firstName"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Last Name</Label>
                <Field
                  type="text"
                  name="lastName"
                  className="form-control"
                  placeholder="Doe"
                />
                <ErrorMessage
                  className="error-message"
                  name="lastName"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Email Id</Label>
                <Field
                  type="text"
                  name="email"
                  className="form-control"
                  placeholder="abc@abc.com"
                />
                <ErrorMessage
                  className="error-message"
                  name="email"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Role</Label>
                <Field
                  name="roleId"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    console.log(e.target.value);

                    setFieldValue("roleId", e.target.value);
                  }}
                >
                  <option value="">Select Role</option>
                  {roles.map((row, index) => (
                    <option key={index} value={row.roleId}>
                      {row.roleName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="roleId"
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
