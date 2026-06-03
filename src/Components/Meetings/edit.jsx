import { useState } from "react";
import { FormGroup, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";
import { toast } from 'react-toastify';

const validationSchema = Yup.object({
  stakeholderDetailsId: Yup.string().required("Stakeholder Name is required"),
  title: Yup.string().required("Title is required"),
  details: Yup.string().required("Details is required"),
  dateHeldOn: Yup.date().required("Date is required"),
});
const handleChange =(value, formattedValue) => {
    console.log(value,formattedValue);

  }
const Edit = ({ openModal, setOpenModal, setReload, stakeholderList,data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const today = new Date();
  const [loading, setLoading] = useState(false);
  const [meetingDetails, setMeetingDetails] = useState([]);
  const [selectedStakeholderId, setSelectedStakeholderId] = useState(null);
  const [hasStakeholderId, setHasStakeholderId] = useState(false);
  const addToggle = () => {
    setOpenModal(!openModal);
  };
  const onChangeHandle = async (stakeholderDetailsId) => {
    setSelectedStakeholderId(stakeholderDetailsId);
    setHasStakeholderId(true);
    setLoading(true);
    const response = await axiosInstance.get(
      `csr/GetStakeholderMeetingsFrequncy/${stakeholderDetailsId}`
    );
    console.log(response);
    if (response.status) {
      setMeetingDetails(response.data);
    } else {
      setFormErrorMessage(response.message);
    }
    setLoading(false);
  };
  console.log(data);
  
  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit Meeting</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            stakeholderDetailsId: data.stakeholderDetailsId,
            title: data.title,
            details: data.details,
            dateHeldOn: data.dateHeldOn,
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.put(
              `csr/updateAddStakeholderMeetings/${data.Id}`,
              values
            );
            console.log(response);
            if (response.status) {
              toast.success("Meeting updated successfully");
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
                <Label className="col-form-label">Stakeholder Name</Label>
                <Field
                  name="stakeholderDetailsId"
                  as="select"
                  className="form-control"

                  onChange={(e) => {
                    onChangeHandle(e.target.value);
                    setFieldValue("stakeholderDetailsId", e.target.value);
                  }}
                >
                  <option value="">Select Stakeholder Name</option>
                  {stakeholderList.map((row, index) => (
                    <option key={index} value={row.stakeholderDetailsId}>
                      {row.stakeholder}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  className="error-message"
                  name="stakeholderDetailsId"
                  component="div"
                />
              </FormGroup>
              {hasStakeholderId && selectedStakeholderId ? (
                <div>
                  <Label className="col-form-label">Total Meeting </Label>
                  {loading ? (
                    <div>loading...</div>
                  ) : meetingDetails ? (
                    <div>{meetingDetails.length}</div>
                  ) : null}
                </div>
              ) : null}
              {}
              <FormGroup>
                <Label className="col-form-label">Title</Label>
                <Field type="text" name="title" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="title"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Details</Label>
                <Field as="textarea" name="details" className="form-control" />
                <ErrorMessage
                  className="error-message"
                  name="details"
                  component="div"
                />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Date</Label>
                <DatePicker
                  name="dateHeldOn"
                    value={data.dateHeldOn}
                //   onChange= {(v,f) => handleChange(v, f)}
                  onChange={(v, f) =>
                    setFieldValue("dateHeldOn", dateFormatUTC(v))
                  }
                />
                <ErrorMessage
                  className="error-message"
                  name="dateHeldOn"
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
