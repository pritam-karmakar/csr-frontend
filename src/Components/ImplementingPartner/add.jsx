import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  name: Yup.string().required("Implementing Partner Name is required"),
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setAddModal(!addModal);
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Implementing Partner</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            name: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post(
              "lrms/implementing_partners",
              // values
              {"name": values.name}
            );
            console.log(response);
            if (response.status) {
              toast.success("Implementing Partner added successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
            } else {
              setFormErrorMessage(response.message);
            }
            console.log(values)
          }}
        >
          {({ isSubmitting }) => (
            <FormikForm>
              {formErrorMessage != null && (
                <Alerts attrAlert={{ color: "danger dark" }}>
                  {formErrorMessage}
                </Alerts>
              )}
              <FormGroup>
                <Label className="col-form-label">Implementing Partner Name</Label>
                <Field type="text" name="name" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="name"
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
