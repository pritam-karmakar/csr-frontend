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
  artisanName: Yup.string().required("Artisan Name is required"),
  age: Yup.number().required("Age is required"),
  gender: Yup.string().required("Gender is required"),
  date: Yup.date().required("Date is required"),
  village: Yup.string().required("Village is required"),
  school: Yup.string().required("School is required"),
});

const Add = ({ addModal, setAddModal, setReload, villageList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const { projectId, verticalId } = useParams();
  const [actualProjectId, setActualProjectId] = useState(null);
  const [villageId, setVillageId] = useState("");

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

  useEffect(() => {
    fetchProjects();
  }, [verticalId, projectId]);

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Add Beneficiary</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            artisanName: "",
            age: "",
            gender: "",
            date: "",
            village: "",
            school: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormErrorMessage(null);
            const response = await axiosInstance.post(
              "/csr/art_and_culture_add_benefeciaries",
              {
                project_id: actualProjectId,
                age: parseInt(values.age),
                gender: values.gender,
                date: values.date,
                other_data_a: {
                  artisanName: values.artisanName,
                  age: values.age,
                  gender: values.gender,
                  date: dateFormatUTC(values.date),
                  village: values.village,
                  school: values.school,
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
                    <Field type="number" name="age" className="form-control" />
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
                <Col sm={6}>
                  <FormGroup>
                    <Label className="col-form-label">Date</Label>
                    <DatePicker
                      name="date"
                      value={""}
                      //   onChange= {(v,f) => handleChange(v, f)}
                      onChange={(v, f) =>
                        setFieldValue("date", dateFormatUTC(v))
                      }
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
                      <Label className="col-form-label">Name Of Artisan</Label>
                      <Field
                        type="textarea"
                        name="artisanName"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="artisanName"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">School Name</Label>
                      <Field
                        type="textarea"
                        name="school"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="school"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col sm={6}>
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
