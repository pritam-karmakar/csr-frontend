import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";
import SelectWithSearchAndPagination from "../../Common/Component/SelectWithSearchAndPagination";

const validationSchema = Yup.object({
  shg_name: Yup.string().required("SHG Name is required"),
  shg_formation_date: Yup.date().required("Date is required"),
  shg_formed_by: Yup.string().required("Formed by is required"),
  category: Yup.string().required("Category is required"),
  hamlet: Yup.string().required("Hamlet is required"),
  village_id: Yup.string().required("Village is required"),
});

const Add = ({ addModal, setAddModal, setReload, villageList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [selectedVillageId, setSelectedVillageId] = useState(null);
  const addToggle = () => {
    setAddModal(!addModal);
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add SHG</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            shg_name: "",
            shg_formation_date: "",
            shg_formed_by: "",
            category: "",
            hamlet: "",
            VillageId: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post("csr/shg_add", values);
            if (response.status) {
              toast.success("SHG added successfully");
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
                <Label className="col-form-label">SHG Name</Label>
                <Field
                  name="shg_name"
                  type="textarea"
                  className="form-control"
                ></Field>
                <ErrorMessage
                  className="error-message"
                  name="shg_name"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Date</Label>
                <DatePicker
                  name="shg_formation_date"
                  // onChange= {(v,f) => handleChange(v, f)}
                  onChange={(v, f) =>
                    setFieldValue("shg_formation_date", dateFormatUTC(v))
                  }
                />
                <ErrorMessage
                  className="error-message"
                  name="shg_formation_date"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Formed by</Label>
                <Field
                  type="textarea"
                  name="shg_formed_by"
                  className="form-control"
                />
                <ErrorMessage
                  className="error-message"
                  name="shg_formed_by"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Category</Label>
                <Field as="select" name="category" className="form-control">
                  <option value="">Select Category</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="category"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Hamlet</Label>
                <Field name="hamlet" type="textarea" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="hamlet"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Village</Label>
                {/* <Field name="village_id" as="select" className="form-control" onChange={(e) => { setFieldValue("village_id", e.target.value);}}>
                  <option value='' >Select Village</option>
                  {villageList.map((row, index) => (<option key={index} value={row.villageId} >{row.villageName}</option>))}
                </Field> */}
                <SelectWithSearchAndPagination
                  options={villageList}
                  selectedValue={selectedVillageId}
                  onSelect={(value) => {
                    setSelectedVillageId(value);
                    setFieldValue("village_id", value);
                  }}
                  placeholder={selectedVillageId ?? "Select Village"}
                />
                <ErrorMessage
                  className="error-message"
                  name="village_id"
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
