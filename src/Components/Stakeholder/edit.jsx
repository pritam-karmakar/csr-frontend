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
import { toast } from 'react-toastify';

const validationSchema = Yup.object({
  stakeholder: Yup.string().required("Stakeholder Name is required"),
  materialRisk: Yup.string().required("Material Risk is required"),
  responsibility: Yup.string().required("Responsibility is required"),
  stakeHolderGroupTypeId: Yup.string().required("stakeHolder Type is required"),
  frequencyTypeId: Yup.string().required("Frequency is required"),
});

const Edit = ({ openModal, setOpenModal, setReload, data,grouptype,frequencyTypeList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  

  const addToggle = () => {
    setOpenModal(!openModal);
  };
  console.log(data);
  
  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Stakeholder</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{stakeholder:data.stakeholder, materialRisk: data.materialRisk, responsibility: data.responsibility,stakeHolderGroupTypeId:data.stakeHolderGroupTypeId,frequencyTypeId:data.frequencyTypeId }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(`csr/stakeholder/${data.stakeholderDetailsId}`, values);
            if (response.status) {
              toast.success("Stakeholder updated successfully");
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
                <Label className="col-form-label">Stakeholder Name</Label>
                <Field name="stakeholder" type="textarea"  className="form-control" >
                {/* <option value='' >Select Stakeholder Name</option>
                {stakeholderlist.map((row, index) => (<option key={index} value={row.stakeholderDetailsId} >{row.stakeholder}</option>))} */}
                </Field>
                <ErrorMessage className="error-message" name="stakeholder" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Material Risk</Label>
                <Field type="textarea" name="materialRisk" className="form-control" />
                <ErrorMessage className="error-message" name="materialRisk" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Responsibility</Label>
                <Field type="textarea" name="responsibility" className="form-control" />
                <ErrorMessage className="error-message" name="responsibility" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">StakeHolder Type</Label>
                <Field name="stakeHolderGroupTypeId" as="select" className="form-control" onChange={(e) => { setFieldValue("stakeHolderGroupTypeId", e.target.value);}}>
                  <option value='' >Select Stakeholder Type</option>
                  {grouptype.map((row, index) => (<option key={index} value={row.stakeHolderGroupTypeId} >{row.stakeHolderGroupTypeName}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="stakeHolderGroupTypeId" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Frequency</Label>
                <Field name="frequencyTypeId" as="select" className="form-control" onChange={(e) => { setFieldValue("frequencyTypeId", e.target.value);}}>
                  <option value='' >Select Frequency</option>
                  {frequencyTypeList.map((row, index) => (<option key={index} value={row.frequencyTypeId} >{row.frequency}</option>))}
                </Field>
                <ErrorMessage className="error-message" name="frequencyTypeId" component="div" />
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
