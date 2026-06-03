import { useState, useEffect } from "react";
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
  distName: Yup.string().required("District is required"),
  stateId: Yup.string().required("State is required"),
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [states, setStates] = useState([]);

  useEffect(() => {
    async function fetchStates() {
      const res = await axiosInstance.get('lrms/state');
      if(res.status){
        setStates(res.data)
      }
    }
    fetchStates();
  }, [])

  const addToggle = () => {
    setAddModal(!addModal);
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add District</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ distName: "", stateId: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("lrms/district", values);
            console.log(response)
            if (response.status) {
              addToggle();
              const n = Math.random(0, 999);
              setReload(n)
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
                <Label className="col-form-label">State</Label>
                <Field name="stateId" as="select" className="form-control" onChange={(e) => { setFieldValue("stateId", e.target.value);}}>
                  <option value='' >Select state</option>
                  {states.map((row, index) => (<option key={index} value={row.stateId} >{row.stateName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="stateId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">District</Label>
                <Field type="text" name="distName" className="form-control" />
                <ErrorMessage className="error-message" name="distName" component="div" />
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
