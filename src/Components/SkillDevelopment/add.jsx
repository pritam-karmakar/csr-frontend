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
import { Stepper } from 'react-form-stepper';

const stepSchemas = [
  Yup.object({
    srNo: Yup.number().required("Sr No. is required"),
    candidateName: Yup.string().required("Candidate Name is required"),
    age: Yup.number().required("Age is required"),
    gender: Yup.string().required("Gender is required"),
    category: Yup.string().required("Category is required"),
    dob: Yup.date().required("Date of Birth is required"),
    phoneNumber: Yup.number().required("Phone Number is required"),
    contactNo2: Yup.number().required("Contact Number 2 is required"),
    emailId: Yup.string()
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Email must be in the format abc@abc.com"
    )
    .required("Email ID is required"),
    aadharNo: Yup.number().required("Aadhar Number is required"),
    religion: Yup.string().required("Religion is required"),
    bplOrApl: Yup.string().required("BPL/APL is required"),
    disability: Yup.string().required("Disability is required"),
  }),
  Yup.object({
    village: Yup.string().required("Village is required"),
    grampanchayat: Yup.string().required("Grampanchayat is required"),
    block: Yup.string().required("Block is required"),
    district: Yup.string().required("District is required"),
    state: Yup.string().required("State is required"),
    fatherName: Yup.string().required("Father's Name is required"),
    guardianType: Yup.string().required("Guardian Type is required"),
    maritalStatus: Yup.string().required("Marital Status is required"),
  }),
  Yup.object({
    qualifications: Yup.string().required("Qualifications are required"),
    isPlaced: Yup.string().required("Placement status is required"),
    organisationName: Yup.string().required("Organisation Name is required"),
    location: Yup.string().required("Location is required"),
    salary: Yup.number().required("Salary is required"),
    remark: Yup.string().required("Remark is required"),
    preTrainingStatus: Yup.boolean().required(
      "Pre-Training Status is required"
    ),
    technicalEducation: Yup.boolean().required(
      "Technical Education status is required"
    ),
  }),
  Yup.object({
    bankName: Yup.string().required("Bank Name is required"),
    bankAccountNumber: Yup.number().required("Bank Account Number is required"),
    branchAddress: Yup.string().required("Branch Address is required"),
    ifscCode: Yup.string().required("IFSC Code is required"),
  }),
  Yup.object({
    sd_type: Yup.string().required("Skill Development type is required"),
    adm_date: Yup.date().required("Admission Date is required"),
    canId: Yup.string().required("Candidate ID is required"),
    yearsOfExperience: Yup.string().required("Previous experience is required"),
    traineeAddress: Yup.string().required("Trainee Address is required"),
    traineeState: Yup.string().required("Trainee State is required"),
    pinCode: Yup.number().required("PIN Code is required"),
    courseName: Yup.string().required("Course Name is required"),
    nsdcApprovedCourse: Yup.string().required("NSDC Approval is required"),
    courseDurationHours: Yup.number().required("Course Duration is required"),
    sector: Yup.string().required("Sector is required"),
    sectorOther: Yup.string().required("Name of Sector if Other is required"),
    skillInstructorName: Yup.string().required("Trainer Name is required"),
    mobilizerName: Yup.string().required("Mobilizer Name is required"),
    batchName: Yup.string().required("Batch Name is required"),
    sdmsBatchId: Yup.string().required("SDMS Batch ID is required"),
    batchStartDate: Yup.string().required("Batch Start Date is required"),
    trainingStatus: Yup.string().required("Training Status is required"),
    grade: Yup.string().required("Grade is required"),
    certified: Yup.string().required("Certification status is required"),
    passingOutDate: Yup.string().required("Passing out Date is required"),
    certificateName: Yup.string().required("Certificate name is required"),
    certificateNo: Yup.number().required("Certificate number is required"),
    placementStatus: Yup.boolean().required("Placement Status is required"),
    employmentType: Yup.string().required("Employment Type is required"),
    isDropOut: Yup.boolean().required("Drop Out status is required"),
    isFail: Yup.boolean().required("Fail status is required"),
  }),
  Yup.object({
    // validation for custom fields goes here
    
  }),
];

const Add = ({ addModal, setAddModal, setReload }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const { projectId, verticalId } = useParams();
  const [actualProjectId, setActualProjectId] = useState(null);
  const [states, setStates] = useState([]);
  const [districts, setDistrict] = useState([]);
  const [blocks, setBlock] = useState([]);
  const [gps, setGp] = useState([]);
  const [villages, setVillage] = useState([]);
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [blockId, setBlockId] = useState("");
  const [gpId, setGpId] = useState("");
  const [villageId, setVillageId] = useState("");
  const [customFields, setCustomFields] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep === stepSchemas.length - 1;

  const handleSubmit = async (values, actions) => {
    if (isLastStep) {
      try {
        setFormErrorMessage(null);
        
        const response = await axiosInstance.post(
          "csr/skill-development-add-beneficiarys",
          {
            project_id: actualProjectId,
            age: values.age,
            gender: values.gender,
            qualifications: values.qualifications,
            category: values.category,
            sd_type: values.sd_type,
            adm_date: values.adm_date,
            other_data_a: {
              "srNo": values.srNo,
              "canId": values.canId,
              "candidateName": values.candidateName,
              "phoneNumber": values.phoneNumber,
              "gender": values.gender,
              "dob": values.dob,
              "age": values.age,
              "BPLORAPL": values.bplOrApl,
              "Category": values.category,
              "village": values.village,
              "grampanchayat": values.grampanchayat,
              "block": values.block,
              "district": values.district,
              "blockAndPanchayat": `${values.block}, ${values.grampanchayat}`,
              "fatherName": values.fatherName,
              "emailId": values.emailId,
              "qualification": values.qualifications,
              "disability": values.disability,
              "maritalStatus": values.maritalStatus,
              "isPlaced": values.isPlaced,
              "organisationName": values.organisationName,
              "location": values.location,
              "salary": values.salary,
              "remark": values.remark,
              "Bank Name": values.bankName,
              "Bank Account Number": values.bankAccountNumber,
              "Branch Address": values.branchAddress,
              "IFSC CODE": values.ifscCode,
              "Aadhar No.": values.aadharNo,
              "Religion": values.religion,
              "Guardian type": values.guardianType,
              "Pre-Training Status": values.preTrainingStatus,
              "No. of years of previous experience": values.yearsOfExperience,
              "Contact no. 2 of Trainee": values.contactNo2,
              "Technical Education": values.technicalEducation,
              "Trainee Address": values.traineeAddress,
              "Trainee State": values.traineeState,
              "PIN Code": values.pinCode,
              "Course Name": values.courseName,
              "NSDC Approved Course (Yes/No)": values.nsdcApprovedCourse,
              "Course Duration (hours)": values.courseDurationHours,
              "Sector": values.sector,
              "Name of Sector if Other": values.sectorOther,
              "Skill Instructor/ Trainer Name": values.skillInstructorName,
              "MobilizerName": values.mobilizerName,
              "Batch Name": values.batchName,
              "SDMSBatchId": values.sdmsBatchId,
              "Batch Start Date (dd/mm/yy)": values.batchStartDate,
              "Batch Start Month": new Date(values.batchStartDate).getMonth() + 1,
              "Batch Start Year": new Date(values.batchStartDate).getFullYear(),
              "Training Status": values.trainingStatus,
              "Grade": values.grade,
              "Certified (Yes/No)": values.certified,
              "Passing out Date": values.passingOutDate,
              "Passing out Month": new Date(values.passingOutDate).getMonth() + 1,
              "Passing out Year": new Date(values.passingOutDate).getFullYear(),
              "Certificate name/ Award (degree/diploma/or Certificate level)": values.certificateName,
              "Certificate no. (Certification awarded by partner)": values.certificateNo,
              "Placement Status": values.placementStatus,
              "Employment Type": values.employmentType,
              "isDropOut": values.isDropOut,
              "isFail": values.isFail,
              "adm_date": values.adm_date,
              "sd_type": values.sd_type,
              // Add custom fields dynamically with string keys
              ...customFields.reduce((acc, customField) => {
                acc[`${values[customField.id + "label"]}`] = values[customField.id + "field"];
                return acc;
              }, {}),
            },
          }
        );
  
        // console.log(actualProjectId);
        setAddModal(false);
        if (response.status) {
          toast.success("Beneficiary added successfully");
          addToggle();
          const n = Math.random(0, 999);
          setReload(n);
        } else {
          setFormErrorMessage(response.message);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        setFormErrorMessage("An error occurred while submitting the form.");
      }
    } else {
      setCurrentStep(currentStep + 1);
      
    }
    // console.log("values", values);
    
    actions.setSubmitting(false);
  };

  const loadDistrict = async (state) => {
    if (state !== "") {
      setStateId(state);
      const res = await axiosInstance.get(`lrms/district/${state}`);
      // setDistrict(res.data)
      setDistrict(
        res.data.map((item) => ({
          id: item.distId,
          name: item.distName,
        }))
      );
    } else {
      setStateId("");
      setDistrict([]);
    }
    setBlock([]);
    setGp([]);
    setVillage([]);

    setBlockId("");
    setGpId("");
    setVillageId("");
    setDistrictId("");
  };

  const loadBlock = async (district) => {
    if (district !== "") {
      setDistrictId(district);
      const res = await axiosInstance.get(`lrms/block/${district}`);
      // setBlock(res.data)
      setBlock(
        res.data.map((item) => ({
          id: item.blockId,
          name: item.blockName,
        }))
      );
    } else {
      setDistrictId("");
      setBlock([]);
    }
    setGp([]);
    setVillage([]);

    setGpId("");
    setVillageId("");
  };

  const loadGp = async (block) => {
    if (block !== "") {
      setBlockId(block);
      const res = await axiosInstance.get(`lrms/grampanchayat/${block}`);
      // setGp(res.data)
      setGp(
        res.data.map((item) => ({
          id: item.grampanchayatId,
          name: item.grampanchayatName,
        }))
      );
    } else {
      setBlockId("");
      setGp([]);
    }
    setVillage([]);
    setVillageId("");
  };

  const loadVillage = async (gp) => {
    if (gp !== "") {
      setGpId(gp);
      const res = await axiosInstance.get(`lrms/village/${gp}`);
      // setVillage(res.data)
      setVillage(
        res.data.map((item) => ({
          id: item.villageId,
          name: item.villageName,
        }))
      );
    } else {
      setGpId("");
      setVillage([]);
    }
  };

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

  async function fetchStates() {
    const res = await axiosInstance.get("lrms/state");
    if (res.status) {
      // setStates(res.data)
      setStates(
        res.data.map((item) => ({
          id: item.stateId,
          name: item.stateName,
        }))
      );
    }
  }
  
  useEffect(() => {
    fetchProjects();
  }, [verticalId, projectId]);

  useEffect(() => {
    fetchStates();
  }, []);

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg">
      <ModalHeader toggle={addToggle}>Add Beneficiary</ModalHeader>
      <ModalBody>
        <Formik
          initialValues={{
            age: "",
            gender: "",
            qualifications: "",
            category: "",
            sd_type: "",
            adm_date: "",
            srNo: "",
            canId: "",
            candidateName: "",
            phoneNumber: "",
            dob: "",
            bplOrApl: "",
            village: "",
            grampanchayat: "",
            block: "",
            district: "",
            state: "",
            fatherName: "",
            emailId: "",
            disability: "",
            maritalStatus: "",
            isPlaced: "",
            organisationName: "",
            location: "",
            salary: "",
            remark: "",
            bankName: "",
            bankAccountNumber: "",
            branchAddress: "",
            ifscCode: "",
            aadharNo: "",
            religion: "",
            guardianType: "",
            preTrainingStatus: "",
            yearsOfExperience: "",
            contactNo2: "",
            technicalEducation: "",
            traineeAddress: "",
            traineeState: "",
            pinCode: "",
            courseName: "",
            nsdcApprovedCourse: "",
            courseDurationHours: "",
            sector: "",
            sectorOther: "",
            skillInstructorName: "",
            mobilizerName: "",
            batchName: "",
            sdmsBatchId: "",
            batchStartDate: "",
            trainingStatus: "",
            grade: "",
            certified: "",
            passingOutDate: "",
            certificateName: "",
            certificateNo: "",
            placementStatus: "",
            employmentType: "",
            isDropOut: "",
            isFail: "",
            // this is creating and object of custom initial values and spreaded here
            ...customFields.reduce((acc, customField) => {
              acc[customField.id + "label"] = "";
              acc[customField.id + "field"] = "";
              return acc;
            }, {}),
          }}
          validateOnChange={false} // Disable automatic validation on field change
          validateOnBlur={false}  
          validationSchema={stepSchemas[currentStep]}
          onSubmit={handleSubmit}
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
              <Stepper
                steps={[{ label: 'Personal Information' }, { label: 'Location & Family' }, { label: 'Education & Employment' }, { label: 'Bank Information' }, { label: 'Training Details' }, { label: 'Custom Fields' }]}
                activeStep={currentStep}
                styleConfig={{
                  activeBgColor: '#5C61F2',
                  completedBgColor: '#2E34EE',
                }}
                style={{pointerEvents: "none"}}
              />
              {currentStep === 0 && (
                <>
                  {/* Step 1 fields */}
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
                        <Label className="col-form-label">Candidate Name</Label>
                        <Field
                          type="textarea"
                          name="candidateName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="candidateName"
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
                        <Field
                          as="select"
                          name="gender"
                          className="form-control"
                        >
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
                        <Label className="col-form-label">Category</Label>
                        <Field
                          as="select"
                          name="category"
                          className="form-control"
                        >
                          <option value="">Select Category</option>
                          <option value="GENERAL">General</option>
                          <option value="SC">SC</option>
                          <option value="ST">ST</option>
                          <option value="OBC">OBC</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="category"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Date of Birth</Label>
                        <DatePicker
                          name="dob"
                          value={values.dob}
                          //   onChange= {(v,f) => handleChange(v, f)}
                          onChange={(v, f) =>
                            setFieldValue("dob", dateFormatUTC(v))
                          }
                        />
                        <ErrorMessage
                          className="error-message"
                          name="dob"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Phone Number</Label>
                        <Field
                          type="number"
                          name="phoneNumber"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="phoneNumber"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Contact Number 2
                        </Label>
                        <Field
                          type="number"
                          name="contactNo2"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="contactNo2"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Email ID</Label>
                        <Field
                          type="email"
                          name="emailId"
                          className="form-control"
                          placeholder="abc@abc.com"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="emailId"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Aadhar Number</Label>
                        <Field
                          type="number"
                          name="aadharNo"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="aadharNo"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Religion</Label>
                        <Field
                          type="text"
                          name="religion"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="religion"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">BPL/APL</Label>
                        <Field
                          as="select"
                          name="bplOrApl"
                          className="form-control"
                        >
                          <option value="">Select BPL/APL</option>
                          <option value="BPL">BPL</option>
                          <option value="APL">APL</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="bplOrApl"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={6}>
                      <FormGroup>
                        <Label className="col-form-label">Disability</Label>
                        <Field
                          // type="textarea"
                          as="select"
                          name="disability"
                          className="form-control"
                        >
                          <option value="">Select Disability</option>
                          <option value="YES">Yes</option>
                          <option value="NO">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="disability"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                </>
              )}
              {currentStep === 1 && (
                <>
                  {/* Step 2 fields */}
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">State</Label>
                        <SelectWithSearchAndPagination
                          options={states}
                          selectedValue={stateId}
                          onSelect={(value) => {
                            loadDistrict(value);
                            setFieldValue(
                              "state",
                              states.find((v) => v.id === value)?.name
                            );
                          }}
                          placeholder="Select State"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="state"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">District</Label>
                        <SelectWithSearchAndPagination
                          options={districts}
                          selectedValue={districtId}
                          onSelect={(value) => {
                            loadBlock(value);
                            setFieldValue(
                              "district",
                              districts.find((v) => v.id === value)?.name
                            );
                          }}
                          placeholder="Select District"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="district"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Block</Label>
                        <SelectWithSearchAndPagination
                          options={blocks}
                          selectedValue={blockId}
                          onSelect={(value) => {
                            loadGp(value);
                            setFieldValue(
                              "block",
                              blocks.find((v) => v.id === value)?.name
                            );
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

                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          GP (Gram Panchayat)
                        </Label>
                        <SelectWithSearchAndPagination
                          options={gps}
                          selectedValue={gpId}
                          onSelect={(value) => {
                            loadVillage(value);
                            setFieldValue(
                              "grampanchayat",
                              gps.find((v) => v.id === value)?.name
                            );
                          }}
                          placeholder="Select GP"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="grampanchayat"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Village</Label>
                        <SelectWithSearchAndPagination
                          options={villages}
                          selectedValue={villageId}
                          onSelect={(value) => {
                            setVillageId(value);
                            setFieldValue(
                              "village",
                              villages.find((v) => v.id === value)?.name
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
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Father's Name</Label>
                        <Field
                          type="textarea"
                          name="fatherName"
                          className="form-control"
                        />

                        <ErrorMessage
                          className="error-message"
                          name="fatherName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Guardian Type</Label>
                        <Field
                          type="text"
                          name="guardianType"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="guardianType"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Marital Status</Label>
                        <Field
                          as="select"
                          name="maritalStatus"
                          className="form-control"
                        >
                          <option value="">Select Marital Status</option>
                          <option value="UNMARRIED">Unmarried</option>
                          <option value="MARRIED">Married</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="maritalStatus"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                </>
              )}
              {currentStep === 2 && (
                <>
                  {/* Step 3 fields */}
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Qualifications</Label>
                        <Field
                          type="textarea"
                          name="qualifications"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="qualifications"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Placement Status
                        </Label>
                        <Field
                          // as="select"
                          type="textarea"
                          name="isPlaced"
                          className="form-control"
                        >
                          {/* <option value="">Select Placement Status</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option> */}
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="isPlaced"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Organisation Name
                        </Label>
                        <Field
                          type="textarea"
                          name="organisationName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="organisationName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Location</Label>
                        <Field
                          type="textarea"
                          name="location"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="location"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Salary</Label>
                        <Field
                          type="number"
                          name="salary"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="salary"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Remark</Label>
                        <Field
                          type="textarea"
                          name="remark"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="remark"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Pre-Training Status
                        </Label>
                        <Field
                          as="select"
                          name="preTrainingStatus"
                          className="form-control"
                        >
                          <option value="">Select Status</option>
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="preTrainingStatus"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Technical Education
                        </Label>
                        <Field
                          as="select"
                          name="technicalEducation"
                          className="form-control"
                        >
                          <option value="">Select Status</option>
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="technicalEducation"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                </>
              )}
              {currentStep === 3 && (
                <>
                  {/* Step 4 fields */}
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Bank Name</Label>
                        <Field
                          type="textarea"
                          name="bankName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="bankName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Bank Account Number
                        </Label>
                        <Field
                          type="number"
                          name="bankAccountNumber"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="bankAccountNumber"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Branch Address</Label>
                        <Field
                          type="textarea"
                          name="branchAddress"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="branchAddress"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">IFSC Code</Label>
                        <Field
                          type="text"
                          name="ifscCode"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="ifscCode"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                </>
              )}
              {currentStep === 4 && (
                <>
                  {/* Step 5 fields */}
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">SD Type</Label>
                        <Field
                          type="textarea"
                          name="sd_type"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="sd_type"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Admission Date</Label>
                        <DatePicker
                          name="adm_date"
                          value={values.adm_date}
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
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Candidate Id</Label>
                        <Field
                          type="textarea"
                          name="canId"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="canId"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          No. of years of previous experience
                        </Label>
                        <Field
                          type="number"
                          name="yearsOfExperience"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="yearsOfExperience"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Trainee Address
                        </Label>
                        <Field
                          type="text"
                          name="traineeAddress"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="traineeAddress"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Trainee State</Label>
                        <Field
                          type="text"
                          name="traineeState"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="traineeState"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">PIN Code</Label>
                        <Field
                          type="number"
                          name="pinCode"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="pinCode"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Course Name</Label>
                        <Field
                          type="text"
                          name="courseName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="courseName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          NSDC Approved Course (Yes/No)
                        </Label>
                        <Field
                          as="select"
                          name="nsdcApprovedCourse"
                          className="form-control"
                        >
                          <option value="">Select Status</option>
                          <option value="YES">Yes</option>
                          <option value="NO">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="nsdcApprovedCourse"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Course Duration (Hours)
                        </Label>
                        <Field
                          type="number"
                          name="courseDurationHours"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="courseDurationHours"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Sector</Label>
                        <Field
                          type="text"
                          name="sector"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="sector"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Name of Sector if Other
                        </Label>
                        <Field
                          type="text"
                          name="sectorOther"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="sectorOther"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Skill Instructor/ Trainer Name
                        </Label>
                        <Field
                          type="text"
                          name="skillInstructorName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="skillInstructorName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Mobilizer Name</Label>
                        <Field
                          type="text"
                          name="mobilizerName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="mobilizerName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Batch Name</Label>
                        <Field
                          type="text"
                          name="batchName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="batchName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Batch ID</Label>
                        <Field
                          type="text"
                          name="sdmsBatchId"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="sdmsBatchId"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Batch Start Date
                        </Label>
                        <DatePicker
                          name="batchStartDate"
                          value={values.batchStartDate} // Add the initial value if needed
                          onChange={(v, f) =>
                            setFieldValue("batchStartDate", dateFormatUTC(v))
                          }
                        />
                        <ErrorMessage
                          className="error-message"
                          name="batchStartDate"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Training Status
                        </Label>
                        <Field
                          type="text"
                          name="trainingStatus"
                          className="form-control"
                        ></Field>
                        <ErrorMessage
                          className="error-message"
                          name="trainingStatus"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">Grade</Label>
                        <Field
                          type="text"
                          name="grade"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="grade"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Certification Status
                        </Label>
                        <Field
                          as="select"
                          name="certified"
                          className="form-control"
                        >
                          <option value="">Select Certification Status</option>
                          <option value="YES">Yes</option>
                          <option value="NO">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="certified"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Passing Out Date
                        </Label>
                        <DatePicker
                          name="passingOutDate"
                          value={values.passingOutDate}
                          onChange={(v, f) =>
                            setFieldValue("passingOutDate", dateFormatUTC(v))
                          }
                        />
                        <ErrorMessage
                          className="error-message"
                          name="passingOutDate"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Certificate name (degree/diploma/Certificate level)
                        </Label>
                        <Field
                          type="text"
                          name="certificateName"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="certificateName"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Certificate Number
                        </Label>
                        <Field
                          type="number"
                          name="certificateNo"
                          className="form-control"
                        />
                        <ErrorMessage
                          className="error-message"
                          name="certificateNo"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Placement Status
                        </Label>
                        <Field
                          as="select"
                          name="placementStatus"
                          className="form-control"
                        >
                          <option value="">Select Placement Status</option>
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </Field>
                        <ErrorMessage
                          className="error-message"
                          name="placementStatus"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Employment Type
                        </Label>
                        <Field
                          type="text"
                          name="employmentType"
                          className="form-control"
                        ></Field>
                        <ErrorMessage
                          className="error-message"
                          name="employmentType"
                          component="div"
                        />
                      </FormGroup>
                    </Col>
                    <Col>
                      <FormGroup>
                        <Label className="col-form-label">
                          Drop Out Status
                        </Label>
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
                  </Row>
                  <Row>
                    <Col xs={6}>
                      <FormGroup>
                        <Label className="col-form-label">Fail Status</Label>
                        <Field
                          as="select"
                          name="isFail"
                          className="form-control"
                        >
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
                </>
              )}
              {currentStep === 5 && (
                <>
                  {/* Step 6 fields */}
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
                </>
              )}

              <div className="d-flex justify-content-between">
                {currentStep > 0 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="mt-2 btn btn-primary"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn btn-primary mt-2 ${currentStep === 0 ? "ms-auto" : ""}`}
                >
                  {isLastStep ? "Submit" : "Next"}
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
