import { useState, useEffect } from "react";
import {
  Nav,
  NavItem,
  NavLink,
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
import axios from "axios";

const verticalValidationSchema = Yup.object({
  verticalId: Yup.string().required("Vertical is required"),
  // projectId: Yup.string().required("Project is required"),
  files: Yup.mixed()
    .required("You need to provide a file")
    .test(
      "type",
      "Only the following formats are accepted: .jpeg, .png, webp, .mp4",
      (value) => {
        return (
          value &&
          value.length > 0 &&
          (value[0].type === "image/jpeg" ||
            value[0].type === "image/jpg" ||
            value[0].type === "image/png" ||
            value[0].type === "image/webp" ||
            value[0].type === "video/mp4")
        );
      }
    ),
});

const projectValidationSchema = Yup.object({
  projectId: Yup.string().required("Project is required"),
  files: Yup.mixed()
    .required("You need to provide a file")
    .test(
      "type",
      "Only the following formats are accepted: .jpeg, .png, webp, .mp4",
      (value) => {
        return (
          value &&
          value.length > 0 &&
          (value[0].type === "image/jpeg" ||
            value[0].type === "image/jpg" ||
            value[0].type === "image/png" ||
            value[0].type === "image/webp" ||
            value[0].type === "video/mp4")
        );
      }
    ),
});

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [activeForm, setActiveForm] = useState("vertical");

  const [apiCalling, setApiCalling] = useState(false);

  const [verticals, setVerticals] = useState([]);
  const [projects, setProjects] = useState([]);

  const [projectsTab, setProjectsTab] = useState([]);

  useEffect(() => {
    async function fetchVerticals() {
      const res = await axiosInstance.get("csr/vertical");
      if (res.status) {
        setVerticals(res.data);
      }
    }
    fetchVerticals();
  }, []);

  useEffect(() => {
    async function fetchProjects() {
      const res = await axiosInstance.get("csr/project_list");
      if (res.status) {
        setProjectsTab(res.data);
      }
    }
    fetchProjects();
  }, []);

  async function handleVerticalChange(verticalId) {
    if (verticalId === "") return;
    const res = await axiosInstance.get(
      `csr/project/?verticalId=${verticalId}`
    );
    if (res.status && res.data.projects.length > 0) {
      setProjects(res.data.projects);
    }
  }

  const addToggle = () => {
    setAddModal(!addModal);
  };

  async function handleUpload(url, payload) {
    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(function (response) {
        setApiCalling(false);
        if (response.status) {
          addToggle();
          const n = Math.random(0, 999);
          setReload(n);
        } else {
          setFormErrorMessage(response.message);
        }
      })
      .catch(function (e) {
        console.log("FAILURE!!", e);
      });
  }

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="md">
      <ModalHeader toggle={addToggle}>Add Image</ModalHeader>
      <ModalBody>
        {/* <Nav tabs fill>
          <NavItem>
            <NavLink href="#" active={activeForm === 'vertical'} onClick={() => setActiveForm('vertical')}>
              Vertical Wise
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="#" active={activeForm === 'project'} onClick={() => setActiveForm('project')}>
              Project Wise
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="#" active={activeForm === 'event'} onClick={() => setActiveForm('event')}>
              Event Wise
            </NavLink>
          </NavItem>
        </Nav> */}
        {activeForm === "vertical" && (
          <Formik
            initialValues={{ verticalId: "", projectId: "", files: [] }}
            validationSchema={verticalValidationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              setApiCalling(true);
              setFormErrorMessage(null);
              let formData = new FormData();
              formData.append("verticalId", values.verticalId);
              formData.append("projectId", values.projectId);
              for (let i = 0; i < values.files.length; i++) {
                formData.append("file", values.files[i]);
              }
              handleUpload(
                `${process.env.REACT_APP_API_URL}csr/uploadGallaryFiles?verticalId=${values.verticalId}&projectId=${values.projectId}`,
                formData
              );
            }}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <FormikForm>
                {formErrorMessage != null && (
                  <Alerts attrAlert={{ color: "danger dark" }}>
                    {formErrorMessage}
                  </Alerts>
                )}
                <FormGroup>
                  <Label className="col-form-label">Vertical</Label>
                  <Field
                    name="verticalId"
                    as="select"
                    className="form-control"
                    onChange={(e) => {
                      setFieldValue("verticalId", e.target.value);
                      handleVerticalChange(e.target.value);
                    }}
                  >
                    <option value="">Select Vertical</option>
                    {verticals.map((row, index) => (
                      <option key={index} value={row.verticalId}>
                        {row.verticalName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    className="error-message"
                    name="verticalId"
                    component="div"
                  />
                </FormGroup>
                <FormGroup>
                  <Label className="col-form-label">Project</Label>
                  <Field
                    name="projectId"
                    as="select"
                    className="form-control"
                    onChange={(e) => {
                      setFieldValue("projectId", e.target.value);
                    }}
                  >
                    <option value="">Select Project</option>
                    {projects.map((row, index) => (
                      <option key={index} value={row.projectId}>
                        {row.projectName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    className="error-message"
                    name="projectId"
                    component="div"
                  />
                </FormGroup>
                <FormGroup>
                  <Label className="col-form-label">File</Label>
                  <input
                    accept="image/*,video/*"
                    className="form-control"
                    id="file"
                    name="files"
                    type="file"
                    multiple="multiple"
                    onChange={(event) => {
                      setFieldValue("files", event.currentTarget.files);
                    }}
                  />
                  <ErrorMessage
                    className="error-message"
                    name="files"
                    component="div"
                  />
                </FormGroup>
                <div>
                  <button
                    type="submit"
                    className="d-block pull-right mt-2 btn btn-primary"
                    disabled={apiCalling}
                  >
                    Submit
                  </button>
                </div>
              </FormikForm>
            )}
          </Formik>
        )}
        {/* {activeForm === 'project' && (
          <Formik
            initialValues={{ projectId: "", files: [] }}
            validationSchema={projectValidationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              setApiCalling(true)
              setFormErrorMessage(null);
              let formData = new FormData();
              formData.append("projectId", values.projectId);
              for (let i = 0; i < values.files.length; i++) {
                formData.append("file", values.files[i]);
              }
              handleUpload(`${process.env.REACT_APP_API_URL}csr/uploadGallaryFiles?projectId=${values.projectId}`, formData)
            }}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <FormikForm>
                {formErrorMessage != null && (
                  <Alerts attrAlert={{ color: "danger dark" }}>
                    {formErrorMessage}
                  </Alerts>
                )}

                <FormGroup>
                  <Label className="col-form-label">Project</Label>
                  <Field name="projectId" as="select" className="form-control" onChange={(e) => { setFieldValue("projectId", e.target.value) }}>
                    <option value='' >Select Project</option>
                    {projectsTab.map((row, index) => (<option key={index} value={row.projectId} >{row.projectName}</option>))}
                  </Field>
                  <ErrorMessage className="error-message" name="projectId" component="div" />
                </FormGroup>
                <FormGroup>
                  <Label className="col-form-label">File</Label>
                  <input accept="image/*,video/*" className="form-control" id="file" name="files" type="file" multiple="multiple" onChange={(event) => {
                    setFieldValue("files", event.currentTarget.files);
                  }} />
                  <ErrorMessage className="error-message" name="files" component="div" />
                </FormGroup>
                <div>
                  <button
                    type="submit"
                    className="d-block pull-right mt-2 btn btn-primary"
                    disabled={apiCalling}
                  >
                    Submit
                  </button>
                </div>
              </FormikForm>
            )}
          </Formik>
        )} */}
      </ModalBody>
    </Modal>
  );
};
export default Add;
