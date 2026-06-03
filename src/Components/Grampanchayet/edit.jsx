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
  grampanchayatName: Yup.string().required("Grampanchayat is required"),
  status: Yup.string().required("Status is required"),
  grampanchayatId: Yup.string().required("Grampanchayat is required")
});

const Edit = ({ openModal, setOpenModal, setReload, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };

  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Grampanchayat</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ grampanchayatName: data.grampanchayatName, grampanchayatId: data.grampanchayatId, status: data.status ? 1 : 0 }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put("lrms/grampanchayat", {
              grampanchayatId: values.grampanchayatId,
              grampanchayatName: values.grampanchayatName,
              status: values.status
          });
            if (response.status) {
              addToggle();
              const n = Math.random(0, 999);
              setReload(n)
            } else {
              setFormErrorMessage(response.message);
            }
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
                <Label className="col-form-label">Grampanchayat Name</Label>
                <Field type="text" name="grampanchayatName" className="form-control" />
                <ErrorMessage className="error-message" name="grampanchayatName" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Status</Label>

                <Field name="status" as="select" className="form-control" onChange={(e) => { setFieldValue("status", e.target.value); }}>
                  <option value=''>Select status</option>
                  <option value='1'>Active</option>
                  <option value='0'>Inactive</option>
                </Field>
                <ErrorMessage className="error-message" name="status" component="div" />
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
