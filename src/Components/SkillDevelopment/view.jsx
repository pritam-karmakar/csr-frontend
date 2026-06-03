import { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
  Spinner,
} from "reactstrap";
import { Alerts, Breadcrumbs } from "../../AbstractElements";
import { dateFormat, dateFormatUTC } from "../../utils/utility";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { color } from "highcharts";

const View = ({ viewModal, setViewModal, data }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [othersData, setOthersData] = useState(JSON.parse(data.other_data_a));
  const addToggle = () => {
    setViewModal(!viewModal);
  };

  const groupedOthersData = [
    {
      title: "Personal Information",
      fields: [
        { label: "SR No", value: othersData["srNo"] },
        { label: "Candidate Name", value: othersData["candidateName"] },
        { label: "Phone Number", value: othersData["phoneNumber"] },
        { label: "Gender", value: data.gender === "M" ? "Male" : "Female" },
        { label: "DOB", value: dateFormat(othersData["dob"]) },
        { label: "Age", value: othersData["age"] },
        { label: "Category", value: othersData["category"] },
        { label: "Religion", value: othersData["Religion"] },
        { label: "Aadhar No.", value: othersData["Aadhar No."] },
      ],
    },
    {
      title: "Location & Family",
      fields: [
        { label: "Village", value: othersData["village"] },
        { label: "Grampanchayat", value: othersData["grampanchayat"] },
        { label: "Block", value: othersData["block"] },
        { label: "District", value: othersData["district"] },
        { label: "Father's Name", value: othersData["fatherName"] },
        { label: "Guardian Type", value: othersData["Guardian type"] },
      ],
    },
    {
      title: "Education & Employment",
      fields: [
        { label: "Qualification", value: othersData["qualification"] },
        { label: "Pre-Training Status", value: othersData["Pre-Training Status"] },
        { label: "Technical Education", value: othersData["Technical Education"] },
        { label: "Marital Status", value: othersData["maritalStatus"] },
        { label: "Is Placed", value: othersData["isPlaced"] },
        { label: "Organisation Name", value: othersData["organisationName"] },
        { label: "Location", value: othersData["location"] },
        { label: "Salary", value: othersData["salary"] },
      ],
    },
    {
      title: "Bank Information",
      fields: [
        { label: "Bank Name", value: othersData["Bank Name"] },
        { label: "Bank Account Number", value: othersData["Bank Account Number"] },
        { label: "Branch Address", value: othersData["Branch Address"] },
        { label: "IFSC Code", value: othersData["IFSC CODE"] },
      ],
    },
    {
      title: "Training Details",
      fields: [
        { label: "Course Name", value: othersData["Course Name"] },
        { label: "NSDC Approved Course", value: othersData["NSDC Approved Course (Yes/No)"] },
        { label: "Course Duration", value: othersData["Course Duration (hours)"] },
        { label: "Sector", value: othersData["Sector"] },
        { label: "Skill Instructor", value: othersData["Skill Instructor/ Trainer Name"] },
        { label: "Training Status", value: othersData["Training Status"] },
        { label: "Grade", value: othersData["Grade"] },
      ],
    },
  ];  

  return (
    <Modal
      isOpen={viewModal}
      toggle={addToggle}
      size="lg"
      className="modal-dialog-scrollable"
    >
      <ModalHeader toggle={addToggle}>Details</ModalHeader>
      <ModalBody className="p-0">
        <Formik>
          <div>
            {groupedOthersData.map((group, index) => (
              <Card key={index} className="border-0 shadow-sm rounded-lg mb-0">
                <CardHeader className="bg-light border-bottom p-3">
                  <h5 className="text-muted mb-0">{group.title}</h5>
                </CardHeader>
                <CardBody className="p-3">
                  <Row>
                    {group.fields.map((field, fieldIndex) => (
                      <Col md={4} className="mb-3" key={fieldIndex}>
                        <div className="border rounded p-2 h-100 d-flex flex-column justify-content-between bg-white shadow-sm">
                          <div className="text-muted small font-weight-bold mb-1">
                            {field.label}
                          </div>
                          <div className="text-dark font-weight-bold">
                            {field.value || "N/A"}
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </CardBody>
              </Card>
            ))}
          </div>
        </Formik>
      </ModalBody>
    </Modal>
  );
};

export default View;
