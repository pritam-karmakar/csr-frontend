import React, { Fragment, useEffect, useState } from "react";
import { H4, H6, Breadcrumbs } from "../../AbstractElements";
import axiosInstance from "../../Services/AxiosInstance";
import {
  Card,
  Col,
  Container,
  Row,
  CardHeader,
  CardBody,
  Input,
  Label,
  Spinner,
  FormGroup,
} from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import { useAppSelector } from "../../Redux/hooks";
import DataTable from "react-data-table-component";
import { toast } from "react-toastify";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import AddRolePermissons from "./add";
import { Plus } from "react-feather";

const generateInitialValues = (data) => {
  const values = {};
  data.forEach(({ roleName, moduleName, permissions }) => {
    const key = roleName + moduleName;
    values[key] = permissions;
  });
  return values;
};

const Index = () => {
  const verticals = useAppSelector((state) => state.common.verticals);
  const [pageFilter, setPageFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selected, setSelected] = useState([]);
  const [reload, setReload] = useState("");
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const [disableBox, setDisableBox] = useState(true);
  const [roles, setRoles] = useState([]);
  const [rolePermissions, setRolePermissions] = useState([]);
  const [addRolePermisson, setaddRolePermisson] = useState(false);
  const [module, setmodule] = useState();

  const datatableColumns = (isSubmitting) => [
    {
      name: "Role Name",
      selector: (row) => row.roleName,
      accessor: "roleName",
      sortable: true,
      center: true,
      grow: 2,
    },
    {
      name: "Module Name",
      selector: (row) => row.moduleName,
      accessor: "moduleName",
      center: true,
      grow: 2,
    },
    // {
    //   name: "Sub-Module Name",
    //   selector: (row) => row.subModuleName,
    //   accessor: "subModuleName",
    //   center: true,
    //   grow: 2,
    // },
    {
      name: "View",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="view"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "view",
      center: true,
      grow: 1,
    },
    {
      name: "Add",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="add"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "add",
      center: true,
      grow: 1,
    },
    {
      name: "Edit",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="edit"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "edit",
      center: true,
      grow: 1,
    },
    {
      name: "Delete",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="delete"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "delete",
      center: true,
      grow: 1,
    },
    {
      name: "Import",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="import"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "import",
      center: true,
      grow: 1,
    },
    {
      name: "Export",
      selector: (row) => (
        <div className="d-flex justify-content-center align-items-center p-4">
          <Label
            check
            className={
              row !== selected ? `cursor-not-allowed` : "cursor-pointer"
            }
          >
            <Field
              type="checkbox"
              name={row.roleName + row.moduleName}
              value="export"
              disabled={row !== selected}
              as={Input}
              className="custom-checkbox"
            />
          </Label>
        </div>
      ),
      accessor: "export",
      center: true,
      grow: 1,
    },
    {
      name: "Action",
      selector: (row) => (
        <>
          {row !== selected ? (
            <button
              className="btn btn-primary btn-sm"
              type="button"
              onClick={() => {
                setSelected(row);
              }}
            >
              Edit
            </button>
          ) : (
            <button className="btn btn-success btn-sm" type="submit">
              {isSubmitting ? <Spinner size={"sm"} /> : "Submit"}
            </button>
          )}
        </>
      ),
      ignoreRowClick: true,
      // allowOverflow: true,
      // button: true,
      center: true,
    },
  ];

  const fetchRolesList = async (page) => {
    let url = `admin/get_role_list`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setRoles(res.data);
    }
  };

  const fetchModuleList = async () => {
    let url = `admin/get_module_list`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setmodule(res.data);
    }
  };

  const fetchRolePermissions = async (roleId) => {
    setLoading(true);
    let url = `admin/role_based_permission?roleId=${roleId}`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setRolePermissions(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRolePermissions(1);
    fetchRolesList(1);
    fetchModuleList();
  }, [pageFilter, sortOrder, reload]);

  return (
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="Role Permissions"
        parent="Apps"
        title="Role Permissions"
      />
      <Row className="general-widget">
        <Col>
          <Card className={`o-hidden card`}>
            <CardHeader className="pb-0">
              <Row sm={3} className="justify-content-between align-items-center">
                <Col>
                  <Formik initialValues={{ roleId: 1 }}>
                    {({ isSubmitting, setFieldValue }) => (
                      <FormikForm>
                        <FormGroup>
                          <Label className="col-form-label">Select Role</Label>
                          <Field
                            name="roleId"
                            as="select"
                            className="form-select"
                            onChange={(e) => {
                              fetchRolePermissions(e.target.value);
                              setFieldValue("roleId", e.target.value);
                            }}
                          >
                            {roles.map((row, index) => (
                              <option key={index} value={row.roleId}>
                                {row.roleName}
                              </option>
                            ))}
                          </Field>
                          <ErrorMessage
                            className="error-message"
                            name="roleId"
                            component="div"
                          />
                        </FormGroup>
                      </FormikForm>
                    )}
                  </Formik>
                </Col>
                <div>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ float: "right" }}
                    onClick={() => setaddRolePermisson(true)}
                  >
                    <Plus size={22} />
                    Add Role-Permission
                  </button>
                </div>
              </Row>
            </CardHeader>
            <CardBody>
              <Formik
                initialValues={generateInitialValues(rolePermissions)}
                enableReinitialize={true}
                // todo:- submit only the selected row for update
                onSubmit={async (values, { setSubmitting }) => {
                  const inputValues =
                    values[selected.roleName + selected.moduleName];
                  const formattedValues = {
                    roleId: selected.roleId,
                    moduleId: selected.moduleId,
                    permissions: [
                      {
                        view: inputValues.includes("view"),
                        add: inputValues.includes("add"),
                        edit: inputValues.includes("edit"),
                        delete: inputValues.includes("delete"),
                        import: inputValues.includes("import"),
                        export: inputValues.includes("export"),
                      },
                    ],
                  };
                  const response = await axiosInstance.put(
                    "admin/update_permission_role",
                    formattedValues
                  );
                  console.log(response);
                  if (response.status) {
                    toast.success("Role Permission updated successfully");
                    const n = Math.random(0, 999);
                    setReload(n);
                  } else {
                    // setFormErrorMessage(response.message);
                  }
                  setSelected([]);
                }}
              >
                {({ isSubmitting, setFieldValue }) => (
                  <FormikForm>
                    <DataTable
                      className="data-tables theme-scrollbar"
                      data={rolePermissions}
                      columns={datatableColumns(isSubmitting)}
                      striped={true}
                      progressPending={loading}
                    />
                  </FormikForm>
                )}
              </Formik>
            </CardBody>
          </Card>
        </Col>
      </Row>
      {addRolePermisson && (
        <AddRolePermissons
          addModal = {addRolePermisson}
          setAddModal = {setaddRolePermisson}
          roleData = {roles}
          moduleList= {module}
        />
      )}
    </Container>
  );
};
export default Index;
