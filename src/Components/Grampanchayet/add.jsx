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
  gpName: Yup.string().required("Grampanchayat is required"),
  distId: Yup.string().required("District is required"),
  stateId: Yup.string().required("State is required"),
  blockId: Yup.string().required("Block is required"),
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [states, setStates] = useState([]);
  const [districts, setDistrict] = useState([]);
  const [blocks, setBlock] = useState([]);

  const [stateId, setStateId] = useState('');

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

  const loadDistrict = async (state) => {
    if (state !== "") {
      setStateId(state);
      const res = await axiosInstance.get(`lrms/district/${state}`);
      setDistrict(res.data)
    } else {
      setStateId('')
      setDistrict([])
    }
    setBlock([]);
  }
  const loadBlock = async (district) => {
    if (district !== "") {
      const res = await axiosInstance.get(`lrms/block/${district}`);
      setBlock(res.data)
    } else {
      setBlock([]);
    }
  }

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Grampanchayat</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ gpName: "", distId: "", stateId: "", blockId: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("lrms/grampanchayat",{ grampanchayatName: values.gpName, blockId: values.blockId });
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
                <Field name="stateId" as="select" className="form-control" onChange={(e) => { setFieldValue("stateId", e.target.value);setFieldValue("distId", '');setFieldValue("blockId", '');loadDistrict(e.target.value);}}>
                  <option value='' >Select state</option>
                  {states.map((row, index) => (<option key={index} value={row.stateId} >{row.stateName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="stateId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">District</Label>
                <Field name="distId" as="select" className="form-control" onChange={(e) => { setFieldValue("distId", e.target.value);setFieldValue("blockId", '');loadBlock(e.target.value)}}>
                  <option value='' >Select District</option>
                  {districts.map((row, index) => (<option key={index} value={row.distId} >{row.distName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="distId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Block</Label>
                <Field name="blockId" as="select" className="form-control" onChange={(e) => { setFieldValue("blockId", e.target.value);}}>
                  <option value='' >Select Block</option>
                  {blocks.map((row, index) => (<option key={index} value={row.blockId} >{row.blockName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="blockId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Grampanchayat</Label>
                <Field type="text" name="gpName" className="form-control" />
                <ErrorMessage className="error-message" name="gpName" component="div" />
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
