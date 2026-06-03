import { useEffect, useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  SubModuleName: Yup.string().required("Sub-Module Name is required"),
  moduleId: Yup.string().required("Module Name is required"),
  slug: Yup.string().required("Slug is required"),
  status: Yup.bool().required("Status is required"),
});
const Add = ({ editModal, setEditModal, setReload, modules, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const addToggle = () => {
    setEditModal(!editModal);
  };
  return (
    <Modal isOpen={editModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Sub-Module</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            SubModuleName: data.SubModuleName,
            moduleId: data.moduleId,
            slug: data.slug,
            status: data.status,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("admin/update_sub_module", {
              "subModuleId": data.subModuleId,
              ...values,
            });
            console.log(response);
            if (response.status) {
              toast.success("Sub-Module updated successfully");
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
                <Label className="col-form-label">Sub-Module Name</Label>
                <Field
                  type="text"
                  name="SubModuleName"
                  className="form-control"
                  placeholder="Roles"
                  onChange={(e)=>{
                    setFieldValue("SubModuleName",e.target.value)
                    // setFieldValue("slug",e.target.value.toLowerCase())
                  }}
                />
                <ErrorMessage
                  className="error-message"
                  name="SubModuleName"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Slug</Label>
                <Field
                  type="text"
                  name="slug"
                  className="form-control"
                  placeholder="roles"
                  disabled
                />
                <ErrorMessage
                  className="error-message"
                  name="slug"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Module Name</Label>
                <Field
                  name="moduleId"
                  className="form-control"
                  as="select"
                  onChange={(e) => {
                    console.log(e.target.value);
                    setFieldValue("moduleId", e.target.value);
                  }}
                >
                  <option value="">Select Module</option>
                  {modules.map((module, index) => (
                    <option key={index} value={module.moduleId}>
                      {module.moduleName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="moduleId"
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
