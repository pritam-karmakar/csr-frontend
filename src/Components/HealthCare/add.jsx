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
  age: Yup.number().required("Age is required"),
  gender: Yup.string().required("Gender is required"),
  adm_date: Yup.date().required("Admission Date is required"),
  srNo: Yup.number().required("Sr No. is required"),
  mrNo: Yup.number().required("Mr No. is required"),
  patientId: Yup.string().required("Patient Id is required"),
  patientType: Yup.string().required("Patient Type is required"),
  category: Yup.string().required("Category is required"),
  nameOfPatient: Yup.string().required("Name Of Patient is required"),
  ageIn: Yup.string().required("Age In is required"),
  department: Yup.string().required("Department is required"),
  regDate: Yup.date().required("Adm/Reg - Date is required"),
  admittingDoctor: Yup.string().required("Admitting Doctor is required"),
  city: Yup.string().required("City is required"),
  revisitPatient: Yup.string().required("New/Revisit Patient is required"),
  complaint: Yup.string().required("Complaint is required"),
  village: Yup.string().required("Village is required"),
  block: Yup.string().required("Block is required"),
  diagnosis: Yup.string().required("Diagnosis is required"),
  column19: Yup.string().required("Column19 is required"),
  isDropOut: Yup.string().required("Is Drop Out? is required"),
  isFail: Yup.string().required("Is Fail? is required"),
});

const Add = ({ addModal, setAddModal, setReload, villageList }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const { projectId, verticalId } = useParams();
  const [actualProjectId, setActualProjectId] = useState(null);
  const [villageId, setVillageId] = useState("");
  const [blockId, setBlockId] = useState("");
  const [customFields, setCustomFields] = useState([]);
  const [blocks, setBlock] = useState([]);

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

  const loadBlock = async () => {
    // if (district !== "") {
      // setDistrictId(district);
      const res = await axiosInstance.get(`lrms/block`);
      // setBlock(res.data)
      setBlock(
        res.data.map((item) => ({
          id: item.blockId,
          name: item.blockName,
        }))
      );
    // } else {
      // setDistrictId("");
      // setBlock([]);
    // }
    // setGp([]);
    // setVillage([]);

    // setGpId("");
    // setVillageId("");
  };

  useEffect(() => {
    fetchProjects();
    loadBlock()
  }, [verticalId, projectId]);

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Add Beneficiary</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            age: "",
            gender: "",
            adm_date: "",
            srNo: "",
            mrNo: "",
            patientId: "",
            patientType: "",
            category: "",
            nameOfPatient: "",
            ageIn: "",
            department: "",
            regDate: "",
            admittingDoctor: "",
            city: "",
            revisitPatient: "",
            complaint: "",
            village: "",
            block: "",
            diagnosis: "",
            column19: "",
            isDropOut: "",
            isFail: "",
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
              "csr/healthcare-add-beneficiary",
              {
                project_id: actualProjectId,
                age: parseInt(values.age),
                gender: values.gender,
                adm_date: values.adm_date,
                other_data_a: {
                  "srNo": values.srNo,
                  "mrNo": values.mrNo,
                  "patientId": values.patientId,
                  "patientType": values.patientType,
                  "category": values.category,
                  "patientName": values.nameOfPatient,
                  "age": values.age,
                  "ageIn": values.ageIn,
                  "gender": values.gender,
                  "department": values.department,
                  "adm_Date": parseInt(
                    values.regDate
                  ) /*need to change to original date only 2024 is passing just remove parseInt and validation from backend*/,
                  "admittingDoctor": values.admittingDoctor,
                  "city": values.city,
                  "NewOrRevisitPatient": values.revisitPatient,
                  "complaint": values.complaint,
                  "village": values.village,
                  "block": values.block,
                  "diagnosis": values.diagnosis,
                  // "Column19": values.column19,
                  "isDropOut": values.isDropOut,
                  "isFail": values.isFail,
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
              //   addToggle();
              //   const n = Math.random(0, 999);
              //   setReload(n);
              // } else {
              //   setFormErrorMessage(response.message);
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
                    />
                    <ErrorMessage
                      className="error-message"
                      name="adm_date"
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
              <fieldset className="border rounded-2 p-2">
                <legend className="float-none w-auto px-2">Others</legend>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Sr No.</Label>
                      <Field
                        type="number"
                        name="srNo"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="srNo"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Mr No.</Label>
                      <Field
                        type="number"
                        name="mrNo"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="mrNo"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Patient Id</Label>
                      <Field
                        type="textarea"
                        name="patientId"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="patientId"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Patient Type</Label>
                      <Field
                        type="textarea"
                        name="patientType"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="patientType"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Category</Label>
                      <Field
                        type="textarea"
                        name="category"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="category"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Name Of Patient</Label>
                      <Field
                        type="textarea"
                        name="nameOfPatient"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="nameOfPatient"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Age</Label>
                      <Field
                        type="textarea"
                        name="age"
                        className="form-control"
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
                      <Label className="col-form-label">Age In</Label>
                      <Field
                        type="textarea"
                        name="ageIn"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="ageIn"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Department</Label>
                      <Field
                        type="textarea"
                        name="department"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="department"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Adm/Reg - Date</Label>
                      <DatePicker
                        name="regDate"
                        value={""}
                        //   onChange= {(v,f) => handleChange(v, f)}
                        onChange={(v, f) =>
                          setFieldValue("regDate", dateFormatUTC(v))
                        }
                      />

                      <ErrorMessage
                        className="error-message"
                        name="regDate"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Admitting Doctor</Label>
                      <Field
                        type="textarea"
                        name="admittingDoctor"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="admittingDoctor"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">City</Label>
                      <Field
                        type="textarea"
                        name="city"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="city"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">
                        New/Revisit Patient
                      </Label>
                      <Field
                        type="textarea"
                        name="revisitPatient"
                        className="form-control"
                      />

                      <ErrorMessage
                        className="error-message"
                        name="revisitPatient"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Complaint</Label>
                      <Field
                        type="textarea"
                        name="complaint"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="complaint"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  {/* <Col>
                    <FormGroup>
                      <Label className="col-form-label">Village</Label>
                      <Typeahead
                        id="basic-typeahead-single"
                        labelKey="name"
                        onChange={(selected) => {
                          console.log(selected)
                          if (selected.length > 0) {
                            setFieldValue("village", selected[0].name);
                          } else {
                            setFieldValue("village", "");
                          }
                        }}
                        options={villageList}
                        placeholder="Choose a village..."
                        selected={
                          values.village
                            ? [
                                villageList.find(
                                  (v) => v.name === values.village
                                ),
                              ]
                            : []
                        }
                      />
                      <ErrorMessage
                        className="error-message"
                        name="village"
                        component="div"
                      />
                    </FormGroup>
                  </Col> */}
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Village</Label>
                      <SelectWithSearchAndPagination
                        options={villageList}
                        selectedValue={villageId}
                        onSelect={(value) => {
                          // console.log(villageList.find((v)=> v.id===value)?.name)
                          setVillageId(value);
                          setFieldValue("village", villageList.find((v)=> v.id===value)?.name);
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
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Block</Label>
                      <SelectWithSearchAndPagination
                        options={blocks}
                        selectedValue={blockId}
                        onSelect={(value) => {
                          // console.log(value)
                          setBlockId(value);
                          setFieldValue("block", blocks.find((v)=> v.id===value)?.name);
                        }}
                        placeholder="Select Block"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="block"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Diagnosis</Label>
                      <Field
                        type="textarea"
                        name="diagnosis"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="diagnosis"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Column19</Label>
                      <Field
                        type="textarea"
                        name="column19"
                        className="form-control"
                      />
                      <ErrorMessage
                        className="error-message"
                        name="column19"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Drop Out Status</Label>
                      <Field
                        as="select"
                        name="isDropOut"
                        className="form-control"
                      >
                        <option value="">Select Drop Out Status</option>
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </Field>
                      <ErrorMessage
                        className="error-message"
                        name="isDropOut"
                        component="div"
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <Label className="col-form-label">Fail Status</Label>
                      <Field as="select" name="isFail" className="form-control">
                        <option value="">Select Fail Status</option>
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </Field>
                      <ErrorMessage
                        className="error-message"
                        name="isFail"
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
