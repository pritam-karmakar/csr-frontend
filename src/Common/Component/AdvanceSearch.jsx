import React from "react";
import { Field, Formik, Form as FormikForm, ErrorMessage } from "formik";
import { Row, Col, FormGroup, Label } from "reactstrap";

const AdvanceSearch = ({ onFilterChange }) => (
  <Formik
    initialValues={{
      email: "",
      candidateName: "",
      gender: "",
      district: "",
      block: "",
      grampanchayat: "",
      village: "",
      age: "",
    }}
    onSubmit={(values) => {
      const filters = Object.keys(values)
        .filter((key) => values[key] !== "")
        .map((key) => `${key}=${values[key]}`)
        .join("&");
      onFilterChange(filters);
    }}
  >
    {() => (
      <FormikForm>
        <Row className="general-widget">
          <Col sm="6" lg="3">
            <FormGroup>
              <Label>Email</Label>
              <Field type="email" name="email" className="form-control" />
              <ErrorMessage name="email" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label>Name</Label>
              <Field
                type="text"
                name="candidateName"
                className="form-control"
              />
              <ErrorMessage name="candidateName" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label>Gender</Label>
              <Field as="select" name="gender" className="form-control">
                <option value="">Select</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </Field>
              <ErrorMessage name="gender" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label>District</Label>
              <Field type="text" name="district" className="form-control" />
              <ErrorMessage name="district" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label className="col-form-label f-w-600">Block</Label>
              <Field
                type="text"
                name="block"
                className="form-control input-air-primary"
              />
              <ErrorMessage name="block" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label className="col-form-label f-w-600">Grampanchayat</Label>
              <Field
                type="text"
                name="grampanchayat"
                className="form-control input-air-primary"
              />
              <ErrorMessage name="grampanchayat" component="div" />
            </FormGroup>
          </Col>
          <Col sm="6" lg="3">
            <FormGroup>
              <Label className="col-form-label f-w-600">Village</Label>
              <Field
                type="text"
                name="village"
                className="form-control input-air-primary"
              />
              <ErrorMessage name="village" component="div" />
            </FormGroup>
          </Col>
        </Row>
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </FormikForm>
    )}
  </Formik>
);

export default AdvanceSearch;
