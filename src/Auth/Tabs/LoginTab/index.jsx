import React, { useState, useEffect } from "react";
import { FormGroup, Label, Spinner } from "reactstrap";
import { H4, P, Alerts } from "../../../AbstractElements";
import {
  EmailAddress,
  Password,
  SignIn,
  ForgotPassword,
  RememberPassword,
  FontSize,
} from "../../../Constant";
import { useNavigate } from "react-router-dom";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import man from "../../../assets/images/login/login_bg.jpg";
import axiosInstance from "../../../Services/AxiosInstance";
import { Eye, EyeOff } from "react-feather";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string()
    .min(5, "Password must be at least 5 characters long")
    .required("Required"),
  rememberMe: Yup.boolean(),
});

const LoginTab = () => {
  const [togglePassword, setTogglePassword] = useState(false);
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const history = useNavigate();
  const [value, setValue] = useState(localStorage.getItem("profileURL" || man));

  useEffect(() => {
    localStorage.setItem("profileURL", man);
  }, [value]);

  return (
    <div className="theme-form">
      <H4>Sign In</H4>
      <P>{"Enter your email & password to login"}</P>
      <Formik
        initialValues={{
          email: localStorage.getItem("rememberValues") || "",
          password: "",
          rememberMe: localStorage.getItem("rememberValues") ? true : false,
        }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          console.log(values, "form values");
          setFormErrorMessage(null);
          
          const response = await axiosInstance.post("login", values);

          if (response.status) {
            const userData = response.data;
            setValue(man);
            localStorage.setItem(
              "Name",
              userData.firstName + " " + userData.lastName
            );
            localStorage.setItem("login", JSON.stringify(true));
            localStorage.setItem("token", userData.accessToken);
            localStorage.setItem("user", JSON.stringify(userData));
            history(`${process.env.PUBLIC_URL}/dashboard`);
          } else {
            setFormErrorMessage(response.message);
          }
        }}
      >
        {({ isSubmitting }) => (
          <FormikForm>
            {formErrorMessage && (
              <Alerts attrAlert={{ color: "red" }}>{formErrorMessage}</Alerts>
            )}
            <FormGroup>
              <Label className="col-form-label" style={{ fontSize: "17px" }}>
                {EmailAddress}
              </Label>
              <Field type="email" name="email" className="form-control" />
              <ErrorMessage
                name="email"
                component="span"
                className="text-danger"
              />
            </FormGroup>
            <FormGroup className="position-relative">
              <Label className="col-form-label" style={{ fontSize: "17px" }}>
                {Password}
              </Label>
              <div className="position-relative">
                <Field
                  className="form-control pe-5"
                  type={togglePassword ? "text" : "password"}
                  name="password"
                />
                <div
                  className="position-absolute end-0 top-50 translate-middle-y me-3"
                  style={{ cursor: "pointer" }}
                  onClick={() => setTogglePassword(!togglePassword)}
                >
                  {togglePassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
              <ErrorMessage
                name="password"
                component="span"
                className="text-danger"
              />
            </FormGroup>
            <FormGroup className="mb-0 position-relative">
              <div className="checkbox d-flex justify-content-end">
                {/* <Label>
                  <Field type="checkbox" name="rememberMe" />
                  {RememberPassword}
                </Label> */}
                <a className="link link-underline link-underline-opacity-0" href="#javascript">
                  {ForgotPassword}
                </a>
              </div>
            </FormGroup>
            <div>
              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {SignIn}
                {isSubmitting && <Spinner color="white" size="sm" />}
              </button>
            </div>
          </FormikForm>
        )}
      </Formik>
    </div>
  );
};

export default LoginTab;
