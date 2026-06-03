import { useEffect, useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  area_name: Yup.string().required("Area is required"),
  latitude: Yup.string().required("Latitude is required"),
  longitude: Yup.string().required("Longitude is required"),
  village_id: Yup.number(),
});

const Edit = ({ openModal, setOpenModal, setReload, data, villageList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };

  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Area</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            area_name: data.area_name,
            latitude: data.latitude,
            longitude: data.longitude,
            status: data.status ? 1 : 0,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(
              `lrms/areas/${data.id}`,
              values
            );
            if (response.status) {
              toast.success("Area updated successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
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
                <Label className="col-form-label">Area Name</Label>
                <Field type="text" name="area_name" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="area_name"
                  component="div"
                />
              </FormGroup>
              <fieldset className="border rounded-3 p-3">
                <legend
                  className="float-none w-auto px-3"
                  style={{ color: "#5C61F2", fontWeight: "600" }}
                >
                  Enter Location
                </legend>
                <FormGroup>
                  <Label className="col-form-label">Latitude</Label>
                  <Field type="text" name="latitude" className="form-control" />
                  <ErrorMessage
                    className="error-message"
                    name="latitude"
                    component="div"
                  />
                </FormGroup>{" "}
                <FormGroup>
                  <Label className="col-form-label">Longitude</Label>
                  <Field
                    type="text"
                    name="longitude"
                    className="form-control"
                  />
                  <ErrorMessage
                    className="error-message"
                    name="longitude"
                    component="div"
                  />
                </FormGroup>
              </fieldset>
              <FormGroup>
                <Label className="col-form-label">Village Name</Label>
                <Field className="form-control" as="select" name="village_id" onChange={(e) => setFieldValue("village_id", e.target.value)}>
                <option value='' >Select Village Name</option>
                {villageList.map((row, index) => (<option key={index} value={row.villageId} >{row.villageName}</option>))}
                </Field>
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Status</Label>
                <Field
                  name="status"
                  as="select"
                  className="form-control"
                  onChange={(e) => {
                    setFieldValue("status", e.target.value);
                  }}
                >
                  <option value="">Select status</option>
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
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
