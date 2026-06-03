import { useEffect, useState } from "react";
import {
  Col,
  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
} from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts } from "../../AbstractElements";
import { toast } from "react-toastify";
import { DatePicker } from "reactstrap-date-picker";
import { dateFormatUTC } from "../../utils/utility";
import SelectWithSearchAndPagination from "../../Common/Component/SelectWithSearchAndPagination";
import { Typeahead } from "react-bootstrap-typeahead";
import { useParams } from "react-router";
import { ArrowRight, MinusCircle } from "react-feather";

const validationSchema = Yup.object({
  admissionNo: Yup.number().required("Admission No. is required"),
  studentsName: Yup.string().required("Student's Name is required"),
  dob: Yup.date().required("Date of birth is required"),
  fathersName: Yup.string().required("Father's Name is required"),
  mothersName: Yup.string().required("Mother's Name is required"),
  contactNo: Yup.string()
    .matches(
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
      "Contact No. must be in the format 9988776655"
    )
    .required("Contact No. is required"),
  class: Yup.string().required("Class is required"),
  section: Yup.string().required("Section is required"),
  village: Yup.string().required("Village is required"),
  age: Yup.number().required("Age is required"),
  gender: Yup.string().required("Gender is required"),
  school_name: Yup.string().required("School Name is required"),
  adm_date: Yup.date().required("Adm./Reg. Date is required"),
});

const Add = ({ addModal, setAddModal, setReload, villageList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const { projectId, verticalId } = useParams();
  const [actualProjectId, setActualProjectId] = useState(null);
  const [villageId, setVillageId] = useState("");
  const [customFields, setCustomFields] = useState([]);

  const addToggle = () => {
    setAddModal(!addModal);
  };

  async function fetchProjects() {
    try {
      const res = await axiosInstance.get(
        "csr/project?verticalSlug=" + verticalId
      );
      if (res.status) {
        setActualProjectId(
          res.data?.projects.find(
            (project) => project.projectSlug === projectId
          ).projectId
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  const addFieldHandler = () => {
    setCustomFields((prevFields) => {
      return [...prevFields, { id: Date.now(), label: "", field: "" }];
    });
  };

  const deleteFieldHandler = (id) => {
    setCustomFields((prevFields) => {
      return prevFields.filter((prevField) => prevField.id !== id);
    });
  };

  useEffect(() => {
    fetchProjects();
  }, [verticalId, projectId]);

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Add Beneficiary</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            admissionNo: "",
            studentsName: "",
            dob: "",
            fathersName: "",
            mothersName: "",
            contactNo: "",
            class: "",
            section: "",
            school_name: "",
            age: "",
            gender: "",
            adm_date: "",
            village: "",
            // this is creating and object of custom initial values and spreaded here
            ...customFields.reduce((acc, customField) => {
              acc[customField.id + "label"] = "";
              acc[customField.id + "field"] = "";
              return acc;
            }, {}),
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post(
              "csr/education_add_beneficiarys",
              {
                project_id: actualProjectId,
                age: parseInt(values.age),
                gender: values.gender,
                adm_date: values.adm_date,
                class: values.class,
                section: values.section,
                other_data_a: {
                  admission_no: values.admissionNo,
                  student_name: values.studentsName,
                  dob: dateFormatUTC(values.dob),
                  father_name: values.fathersName,
                  mother_name: values.mothersName,
                  contact_no: values.contactNo,
                  class: values.class,
                  section: values.section,
                  school_name: values.school_name,
                  age: values.age,
                  gender: values.gender,
                  adm_Date: dateFormatUTC(values.adm_date),
                  village: values.village,
                  ...customFields.reduce((acc, customField) => {
                    acc[values[customField.id + "label"]] =
                      values[customField.id + "field"];
                    return acc;
                  }, {}),
                },
              }
            );
            console.log("values", values);
            setAddModal(false);
            if (response.status) {
              toast.success("Beneficiary added successfully");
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
              {/* <FormGroup>
                <Label className="col-form-label">Name</Label>
                <Field name="name" type="textarea"  className="form-control" >
                </Field>
                <ErrorMessage className="error-message" name="name" component="div" />
              </FormGroup> */}
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Age</Label>
                    <Field
                      type="number"
                      name="age"
                      className="form-control"
                      placeholder="18"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="age"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Gender</Label>
                    <Field as="select" name="gender" className="form-control">
                      <option value="">Select Gender</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                      <option value="O">Others</option>
                    </Field>
                    <ErrorMessage
                      className="error-message"
                      name="gender"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Admission Date</Label>
                    <DatePicker
                      name="adm_date"
                      value={""}
                      //   onChange= {(v,f) => handleChange(v, f)}
                      onChange={(v, f) =>
                        setFieldValue("adm_date", dateFormatUTC(v))
                      }
                      placeholder="01/01/2025"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="adm_date"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                <Col>
                  <FormGroup>
                    <Label className="col-form-label">Class</Label>
                    <Field
                      type="textarea"
                      name="class"
                      className="form-control"
                      placeholder="Type in Roman letter EX:-XII"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="class"
                      component="div"
                    />
                  </FormGroup>
                </Col>
                {/* <Col>
              <FormGroup>
                <Label className="col-form-label">Village</Label> 
                <SelectWithSearchAndPagination
              options={villageList}
              selectedValue={selectedVillageId}
              onSelect={(value) => {setSelectedVillageId(value);   setFieldValue("village_id",value)
              }}
              placeholder={selectedVillageId ?? 'Select Village'}
            />
                <ErrorMessage className="error-message" name="village_id" component="div" />
              </FormGroup>
              </Col> */}
              </Row>
              <Row>
                <Col xs={6}>
                  <FormGroup>
                    <Label className="col-form-label">Section</Label>
                    <Field
                      type="textarea"
                      name="section"
                      className="form-control"
                      placeholder="A"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="section"
                      component="div"
                    />
                  </FormGroup>
                </Col>
              </Row>

              <fieldset className="border rounded-2 p-2">
                <legend className="float-none w-auto px-2">Others</legend>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Admission No.</Label>
                      <Field
                        type="number"
                        name="admissionNo"
                        className="form-control"
                        placeholder="123"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="admissionNo"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Student's Name</Label>
                      <Field
                        type="textarea"
                        name="studentsName"
                        className="form-control"
                        placeholder="AKASH SAHU"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="studentsName"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Date of birth</Label>
                      <DatePicker
                        name="dob"
                        value={""}
                        //   onChange= {(v,f) => handleChange(v, f)}
                        onChange={(v, f) =>
                          setFieldValue("dob", dateFormatUTC(v))
                        }
                        placeholder="01/01/1999"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="dob"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Father's Name</Label>
                      <Field
                        type="textarea"
                        name="fathersName"
                        className="form-control"
                        placeholder="BISWAMBARA SAHU"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="fathersName"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Mother's Name</Label>
                      <Field
                        type="textarea"
                        name="mothersName"
                        className="form-control"
                        placeholder="KUNTI SAHU"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="mothersName"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Contact No.</Label>
                      <Field
                        type="number"
                        name="contactNo"
                        className="form-control"
                        placeholder="9988776655"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="contactNo"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                <Col>
                    <FormGroup>
                      <Label className="col-form-label">School Name</Label>
                      <Field
                        type="textarea"
                        name="school_name"
                        className="form-control"
                        placeholder="DAV School"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="school_name"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col xs={6}>
                    <FormGroup>
                      <Label className="col-form-label">Village</Label>
                      <SelectWithSearchAndPagination
                        options={villageList}
                        selectedValue={villageId}
                        onSelect={(value) => {
                          // console.log(villageList.find((v)=> v.id===value)?.name)
                          setVillageId(value);
                          setFieldValue(
                            "village",
                            villageList.find((v) => v.id === value)?.name
                          );
                        }}
                        placeholder="Select Village"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="village"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>

                {/* custom field added here */}
                {customFields.map((customField) => {
                  return (
                    <Row key={customField.id} className="mb-3">
                      <Col md={5}>
                        <Field
                          type="textarea"
                          name={customField.id + "label"}
                          className="form-control"
                          style={{ fontWeight: "600" }}
                        />
                      </Col>
                      <Col
                        className="d-flex justify-content-start align-items-center"
                        xs="auto"
                      >
                        <ArrowRight />
                      </Col>
                      <Col md={5}>
                        <Field
                          type="textarea"
                          name={customField.id + "field"}
                          className="form-control"
                        />
                      </Col>
                      <Col
                        className="d-flex justify-content-start align-items-center"
                        xs="auto"
                      >
                        <button
                          type="button"
                          className="border-0 bg-white"
                          onClick={deleteFieldHandler.bind(
                            null,
                            customField.id
                          )}
                        >
                          <MinusCircle color="red" />
                        </button>
                      </Col>
                    </Row>
                  );
                })}
                <div className="d-flex justify-content-center">
                  <button
                    className="d-block mt-2 btn btn-primary"
                    type="button"
                    onClick={addFieldHandler}
                  >
                    Add Custom Field
                  </button>
                </div>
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
