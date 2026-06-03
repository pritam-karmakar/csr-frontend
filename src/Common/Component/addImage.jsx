import { useState, useEffect } from "react";
import {
  Modal,
  ModalBody,
  ModalHeader,
  FormGroup,
  Label,
} from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Alerts } from "../../AbstractElements";
import axios from 'axios';

const imageValidationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  files: Yup.mixed()
    .required("You need to provide a file")
    .test("type", "Only .jpeg, .png, .webp, and .mp4 formats are accepted", (value) => {
      return value && value.length > 0 && (
        value[0].type === "image/jpeg" ||
        value[0].type === "image/jpg" ||
        value[0].type === "image/png" ||
        value[0].type === "image/webp" ||
        value[0].type === 'video/mp4'
      );
    })
});

const Add = ({ addImageModal, setaddImageModal, verticalId, projectId }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [apiCalling, setApiCalling] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addToggle = () => setaddImageModal(!addImageModal);

  const handleUpload = async (url, payload) => {
    try {
      setIsSubmitting(true);
      const response = await axios.post(url, payload, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setApiCalling(false);
      if (response.status === 200 ) {
        addToggle();
      } else {
        setFormErrorMessage(response.data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
       setFormErrorMessage("An error occurred during upload.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={addImageModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Image</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ title: "", description: "", files: [] }}
          validationSchema={imageValidationSchema}
          onSubmit={async (values) => {
            setApiCalling(true);
            setFormErrorMessage(null);
            const formData = new FormData();
            formData.append("verticalSlug", verticalId);
            formData.append("projectSlug", projectId);
            for (const file of values.files) { // Use for...of for better readability
              formData.append("file", file);
            }
            handleUpload(`${process.env.REACT_APP_API_URL}csr/uploadGallaryFiles`, formData);
          }}
        >
          {({ setFieldValue }) => (
            <FormikForm>
              {formErrorMessage && (
                <Alerts attrAlert={{ color: "danger dark" }}>{formErrorMessage}</Alerts>
              )}
              <FormGroup>
                <Label className="col-form-label">Title</Label>
                <Field name="title" type="textarea" className="form-control" />
                <ErrorMessage className="error-message" name="title" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">Description</Label>
                <Field name="description" type="textarea" className="form-control" />
                <ErrorMessage className="error-message" name="description" component="div" />
              </FormGroup>
              <FormGroup>
                <Label className="col-form-label">File</Label>
                <input
                  accept="image/*,video/*"
                  className="form-control"
                  id="file"
                  name="files"
                  type="file"
                  multiple
                  onChange={(event) => {
                    setFieldValue("files", event.currentTarget.files);
                  }}
                />
                <ErrorMessage className="error-message" name="files" component="div" />
              </FormGroup>
              <button
                type="submit"
                className="d-block pull-right mt-2 btn btn-primary"
                disabled={isSubmitting}
              >
                Submit
              </button>
            </FormikForm>
          )}
        </Formik>
      </ModalBody>
    </Modal>
  );
};

export default Add;