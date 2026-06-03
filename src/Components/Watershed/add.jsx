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
  sl_no: Yup.number().required("Sl No. is required"),
  beneficiary_name: Yup.string().required("Beneficiary Name is required"),
  father_or_husband_name: Yup.string().required(
    "Father / Husband Name is required"
  ),
  village: Yup.string().required("Village is required"),
  gp_name: Yup.string().required("GP is required"),
  name_of_activity: Yup.string()
    .max(50, "Name of activity must be at most 50 characters")
    .required("Name of activity is required"),
  age: Yup.number().required("Age is required"),
  gender: Yup.string().required("Gender is required"),
  date: Yup.date().required("Date is required"),
});

const Add = ({ addModal, setAddModal, setReload, villageList, gpList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const { projectId, verticalId } = useParams();
  const [actualProjectId, setActualProjectId] = useState(null);
  const [villageId, setVillageId] = useState("");
  const [gpId, setGpId] = useState("");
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
            sl_no: "",
            beneficiary_name: "",
            father_or_husband_name: "",
            name_of_activity: "",
            age: "",
            gender: "",
            date: "",
            village: "",
            gp_name: "",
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
              "csr/water_shed_add_beneficiarys",
              {
                project_id: actualProjectId,
                age: parseInt(values.age),
                gender: values.gender,
                date: values.date,
                other_data_a: {
                  sl_no: values.sl_no,
                  beneficiary_name: values.beneficiary_name,
                  father_or_husband_name: values.father_or_husband_name,
                  name_of_activity: values.name_of_activity,
                  age: values.age,
                  gender: values.gender,
                  date: dateFormatUTC(values.date),
                  village: values.village,
                  gp_name: values.gp_name,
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
                <Col xs={6}>
                  <FormGroup>
                    <Label className="col-form-label">Date</Label>
                    <DatePicker
                      name="date"
                      value={""}
                      //   onChange= {(v,f) => handleChange(v, f)}
                      onChange={(v, f) =>
                        setFieldValue("date", dateFormatUTC(v))
                      }
                      placeholder="01/01/2025"
                    />
                    <ErrorMessage
                      className="error-message"
                      name="date"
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
                      <Label className="col-form-label">Sl No.</Label>
                      <Field
                        type="number"
                        name="sl_no"
                        className="form-control"
                        placeholder="123"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="sl_no"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Beneficiary Name</Label>
                      <Field
                        type="textarea"
                        name="beneficiary_name"
                        className="form-control"
                        placeholder="AKASH SAHU"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="beneficiary_name"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">
                        Father/Husband Name
                      </Label>
                      <Field
                        type="textarea"
                        name="father_or_husband_name"
                        className="form-control"
                        placeholder="BISWAMBARA SAHU"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="father_or_husband_name"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Name of activity</Label>
                      <Field
                        type="textarea"
                        name="name_of_activity"
                        className="form-control"
                        placeholder="BISWAMBARA SAHU"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="name_of_activity"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Gp Name</Label>
                      <SelectWithSearchAndPagination
                        options={gpList}
                        selectedValue={villageId}
                        onSelect={(value) => {
                          setGpId(value);
                          setFieldValue(
                            "gp_name",
                            gpList.find((v) => v.id === value)?.name
                          );
                        }}
                        placeholder="Select Gp"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="gp_name"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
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
