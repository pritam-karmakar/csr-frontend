import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  name: Yup.string().required("Implementing Partner Name is required"),
  status: Yup.boolean().required("Status is required"),
});

const Edit = ({ openModal, setOpenModal, setReload, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const editToggle = () => {
    setOpenModal(!openModal);
  };
  console.log(data);

  return (
    <Modal isOpen={openModal} toggle={editToggle} size="md">
      <ModalHeader editToggle={editToggle}>
        Edit Implementing Partner
      </ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            name: data.name,
            id: data.id,
            status: data.status ? true : false,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(
              "lrms/implementing_partners",
              values
              //   {"name": values.name,
              //     "id": values.id
              //   }
            );
            console.log(values);
            console.log(response);
            if (response.status) {
              toast.success("Implementing Partner updated successfully");
              editToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else {
              setFormErrorMessage(response.message);
            }
            console.log(values);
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
                <Label className="col-form-label">
                  Implementing Partner Name
                </Label>
                <Field type="text" name="name" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="name"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Status</Label>
                <Field
                  as="select"
                  name="status"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("status", e.target.value);
                  }}
                >
                  <option value="">Select status</option>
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
