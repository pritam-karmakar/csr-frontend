import { useState } from "react";
import {

  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,

} from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";

const validationSchema = Yup.object({
  verticalName: Yup.string().required("Vertical Name is required"),
  description: Yup.string().required("Description Name is required"),
});

const Edit = ({ openModal, setOpenModal, setReload, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };

  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Vertical</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ verticalName: data.verticalName, description:data.description, verticalId: data.verticalId}}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("csr/vertical", values);
            console.log(response)
            if (response.status) {
                addToggle();
                const n= Math.random(0,999);
                setReload(n)
            } else {
              setFormErrorMessage(response.message);
            }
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
                <Label className="col-form-label">Vertical Name</Label>
                <Field type="text" name="verticalName" className="form-control" />
                <ErrorMessage className="error-message" name="verticalName" component="div" />
              </FormGroup>
              {/* onChange={(e) => { setFieldValue("verticalId", e.target.value);}} */}
              <FormGroup>
                <Label className="col-form-label">Description</Label>
                <Field type="textarea" name="description" className="form-control" />
                <ErrorMessage className="error-message" name="description" component="div" />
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
