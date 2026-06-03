import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field } from "formik";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const AddRolePermissons = ({
  addModal,
  setAddModal,
  setReload,
  moduleList,
  roleData,
}) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const addToggle = () => {
    setAddModal(!addModal);
  };
  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Role Permission</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            moduleId: "",
            roleId: 0,
          }}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post(
              "admin/add_default_permission",
              values
            );
            if (response.status === true || response.response.status === 200) {
              toast.success("Role Permission added successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else if (response.response.status === 400) {
              setFormErrorMessage(response.response.data.body.message);
            } else {
              setFormErrorMessage(response.response.data.message);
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
                  name="roleId"
                  as="select"
                  className="form-select cursor-pointer"
                  onchange={(e) => {
                    setFieldValue("roleId", e.target.value);
                  }}
                >
                  <option value="">Select Role</option>
                  {roleData.map((item, index) => (
                    <option key={index} value={item.roleId}>
                      {item.roleName}
                    </option>
                  ))}
                </Field>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Module Name</Label>
                <Field
                  name="moduleId"
                  as="select"
                  className="form-select cursor-pointer"
                  onchange={(e) => {
                    setFieldValue("moduleId", e.target.value);
                  }}
                >
                  <option value="">Select Module</option>
                  {moduleList.map((item, index) => (
                    <option key={index} value={item.moduleId}>
                      {item.moduleName}
                    </option>
                  ))}
                </Field>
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
export default AddRolePermissons;
