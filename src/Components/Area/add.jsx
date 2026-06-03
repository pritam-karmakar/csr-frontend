import { useState, useEffect } from "react";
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
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);

  const addToggle = () => {
    setAddModal(!addModal);
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Area</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            area_name: "",
            latitude: "",
            longitude: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("lrms/areas", values);
            if (response.status) {
              toast.success("Area added successfully");
              addToggle();
              const n = Math.random(0, 999);
              setReload(n);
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
                <Label className="col-form-label">Area</Label>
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
