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
import Dropzone from "react-dropzone";

// const validationSchema = Yup.object({
//     name: Yup.string().required("Project Name is required"),
  
// });

const Edit = ({ openModal, setOpenModal, setReload,data}) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const addToggle = () => {
    setOpenModal(!openModal);
  };
  const handleFileDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];


    // Read the uploaded file as a data URL (base64 encoded string)

    console.log("file",file);

    if (!file) {
      setFormErrorMessage("Please upload a valid file.");
      return;
    }

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg'];
    if (!validTypes.includes(file.type)) {
      setFormErrorMessage("Invalid file type. Only png or jpeg files are allowed.");
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setFormErrorMessage("File size exceeds 2 MB. Please select a smaller file.");
      return;
    }
 
    setFormErrorMessage(null);
    setSelectedFile(file);
  };
  return (
    <Modal isOpen={openModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Edit ESGS</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{ name: data.name}}
        //   validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const formData = new FormData();
            formData.append('image_path', selectedFile);
            formData.append('name', values.name);
            const response = await axiosInstance.post(`csr/esgs_update?esgsId=${data.esgsId}`, formData);
            console.log(response)
            if (response.status) {
              toast.success("Esgs added successfully");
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
                <Label className="col-form-label">ESGS Name</Label>
                <Field name="name" type="textarea" className="form-control" />
               
          
                <ErrorMessage className="error-message" name="name" component="div" />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="file" className="mb-2">
                  Select Image File for 
                </Label>
                <Dropzone 
                  onDrop={handleFileDrop}
                  multiple={false}
                >
                  {({ getRootProps, getInputProps }) => (
                    <div {...getRootProps()} className="dropzone border rounded p-4 text-center">
                      <input {...getInputProps()} />
                      {selectedFile ? (
                        <p className="m-0">Selected file: <span className="text-danger">{selectedFile.name}</span></p>
                      ) : (
                        <p className="m-0">Drag and drop a png or jpeg file here, or click to select one (Max size: 2 MB)</p>
                      )}
                    </div>
                  )}
                </Dropzone>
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
