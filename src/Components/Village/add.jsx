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
import { toast } from 'react-toastify';

const validationSchema = Yup.object({
  villageName: Yup.string().required("Village is required"),
  
  stateId: Yup.string().required("State is required"),
  distId: Yup.string().required("District is required"),
  blockId: Yup.string().required("Block is required"),
  gpId: Yup.string().required("Grampanchayat is required"),
  latitude: Yup.string().required("Latitude is required"),
  longitude: Yup.string().required("Longitude is required"),
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [states, setStates] = useState([]);
  const [districts, setDistrict] = useState([]);
  const [blocks, setBlock] = useState([]);
  const [gps, setGp] = useState([]);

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
    setGp([])
  }
  const loadBlock = async (district) => {
    if (district !== "") {
      const res = await axiosInstance.get(`lrms/block/${district}`);
      setBlock(res.data)
    } else {
      setBlock([]);
    }
    setGp([])
  }

  const loadGp = async (block) => {
    if (block !== "") {
      const res = await axiosInstance.get(`lrms/grampanchayat/${block}`);
      setGp(res.data)
    } else {
      setGp([])
    }
  }

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Village</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ villageName: "", distId: "", stateId: "", blockId: "", gpId:"" ,latitude:"",longitude:""}}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("lrms/village",{
              villageName: values.villageName,
              grampanchayatId: values.gpId,
              latitude: parseFloat(values.latitude),
              longitude: parseFloat(values.longitude)
          });
            if (response.status) {
              toast.success("Village added successfully");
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
                <Field name="stateId" as="select" className="form-control" onChange={(e) => { setFieldValue("stateId", e.target.value);setFieldValue("distId", '');setFieldValue("blockId", '');setFieldValue("gpId", '');loadDistrict(e.target.value);}}>
                  <option value='' >Select state</option>
                  {states.map((row, index) => (<option key={index} value={row.stateId} >{row.stateName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="stateId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">District</Label>
                <Field name="distId" as="select" className="form-control" onChange={(e) => { setFieldValue("distId", e.target.value);setFieldValue("blockId", '');setFieldValue("gpId", '');loadBlock(e.target.value)}}>
                  <option value='' >Select District</option>
                  {districts.map((row, index) => (<option key={index} value={row.distId} >{row.distName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="distId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Block</Label>
                <Field name="blockId" as="select" className="form-control" onChange={(e) => { setFieldValue("blockId", e.target.value);setFieldValue("gpId", '');loadGp(e.target.value)}}>
                  <option value='' >Select Block</option>
                  {blocks.map((row, index) => (<option key={index} value={row.blockId} >{row.blockName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="blockId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Grampanchayat</Label>
                <Field name="gpId" as="select" className="form-control" onChange={(e) => { setFieldValue("gpId", e.target.value);}}>
                  <option value='' >Select Grampanchayat</option>
                  {gps.map((row, index) => (<option key={index} value={row.grampanchayatId} >{row.grampanchayatName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="gpId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Village</Label>
                <Field type="text" name="villageName" className="form-control" />
                <ErrorMessage className="error-message" name="villageName" component="div" />
              </FormGroup>
              <fieldset className="border rounded-3 p-3">
                <legend  className="float-none w-auto px-3"
        style={{ color: "#5C61F2", fontWeight: "600" }}>
                 Enter Location
                </legend>
              <FormGroup>
                <Label className="col-form-label">Latitude</Label>
                <Field type="text" name="latitude" className="form-control" />
                <ErrorMessage className="error-message" name="latitude" component="div" />
              </FormGroup> <FormGroup>
                <Label className="col-form-label">Longitude</Label>
                <Field type="text" name="longitude" className="form-control" />
                <ErrorMessage className="error-message" name="longitude" component="div" />
              </FormGroup>
              </fieldset>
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
