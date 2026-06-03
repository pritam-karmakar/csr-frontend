import { useEffect, useState } from "react";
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
  villageName: Yup.string().required("village is required"),
  status: Yup.string().required("Status is required"),
  // grampanchayatId: Yup.string().required("Grampanchayat is required"),
  villageId: Yup.string().required("village Id is required")
});

const Edit = ({ openModal, setOpenModal, setReload, data }) => {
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
    setOpenModal(!openModal);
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
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Village</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ villageName: data.villageName,stateId:data.stateId, grampanchayatId: data.grampanchayatId,villageId: data.villageId, status: data.status ? 1 : 0 }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(`lrms/village/${data.villageId}`, {
     
              villageName: values.villageName,
              latitude: parseFloat(values.latitude),
              longitude: parseFloat(values.longitude),
              status: values.status
          });
            if (response.status) {
              toast.success("Village updated successfully");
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
                      {/* <FormGroup>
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
              </FormGroup> */}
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
              {/* <FormGroup>
                <Label className="col-form-label">Village Name</Label>
                <Field type="text" name="villageName" className="form-control" />
                <ErrorMessage className="error-message" name="villageName" component="div" />
              </FormGroup> */}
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
