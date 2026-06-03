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
      title: "Students Information",
      fields: [
        { label: "Student's Name", value: othersData["student_name"] },
        { label: "Father's Name", value: othersData["father_name"] },
        { label: "Mother's Name", value: othersData["mother_name"] },
        {
          label: "Date of birth",
          value: othersData["dob"] ? dateFormat(othersData["dob"]) : "N/A",
        },
        { label: "AGE", value: othersData.age },
        {
          label: "Gender",
          value:
            data.gender === "M"
              ? "Male"
              : data.gender === "F"
              ? "Female"
              : "Other",
        },
        { label: "Contact No.", value: othersData.contact_no },
        { label: "Village", value: othersData.village },
      ],
    },
    {
      title: "Education Details",
      fields: [
        { label: "Admission No.", value: othersData["admission_no"] ? othersData["admission_no"] : "N/A" },
        { label: "Class", value: othersData["class"] ? othersData["class"] : "N/A" },
        { label: "Section", value: othersData["section"] ? othersData["section"] : "N/A" },
        { label: "School", value: othersData["school_name"] ? othersData["school_name"] : "N/A" },
        {
          label: "Adm./Reg. Date",
          value: dateFormat(data.adm_date) ,
        },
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
