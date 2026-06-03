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
} from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import { useAppSelector } from "../../Redux/hooks";
import DataTable from "react-data-table-component";
import { Plus, Search, X } from "react-feather";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const Index = () => {
  const verticals = useAppSelector((state) => state.common.verticals);
  const [pageFilter, setPageFilter] = useState("");
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const [roles, setRoles] = useState([]);

  const datatableColumns = [
    {
      name: "First Name",
      selector: (row) => row.firstName,
      accessor: "firstName",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Last Name",
      selector: (row) => row.lastName,
      accessor: "lastName",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      accessor: "email",
      sortable: true,
      center: true,
      grow: 2,
    },
    {
      name: "Roles",
      selector: (row) =>
        roles.find((role) => role.roleId == row.roleId)?.roleName,
      accessor: "dateHeldOn",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Action",
      selector: (row) => (
        <>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSelected(row);
              setEditModal(true);
            }}
          >
            Edit
          </button>
          {"     "}
          <button
            className="btn btn-danger text-white btn-sm"
            onClick={() => {
              Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!",
              }).then((result) => {
                if (result.isConfirmed) {
                  const deleteUser = async () => {
                    const response = await axiosInstance.put(
                      "admin/delete_user",
                      {
                        "userId": row.userId,
                        "isDeleted": true,
                      }
                    );
                    console.log(response);
                    if (response.status) {
                      toast.success("User deleted successfully");
                      const n = Math.random(0, 999);
                      setReload(n);
                    }
                  };
                  deleteUser();
                  // Swal.fire({
                  //   title: "Deleted!",
                  //   text: "Your file has been deleted.",
                  //   icon: "success",
                  // });
                }
              });
            }}
          >
            Delete
          </button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      // button: true,
      center: true,
    },
  ];

  const fetchUsersList = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/user_list?page=${page}&limit=${size}`;
    if (sortField != "") {
      url += `&sort=${sortField}`;
    }
    if (sortOrder != "") {
      url += `&order=${sortOrder}`;
    }
    if (searchKeyword !== "") {
      url += `&keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      setUser(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  };

  const fetchRolesList = async (page) => {
    setLoading(true);
    let url = `admin/get_role_list`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setRoles(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsersList(1, perPage);
    fetchRolesList(1);
  }, [pageFilter, sortOrder]);

  const handlePageChange = (page) => {
    console.log("page", page);

    fetchUsersList(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchUsersList(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    console.log(selectedColumn, sortDirection, sortedRows);
    let orders = {
      asc: "ascending",
      desc: "descending",
    };
    setSortField(selectedColumn.accessor);
    setSortOrder(orders[sortDirection]);
  };
  useEffect(() => {
    fetchUsersList(currentPage, perPage);
  }, [reload]);

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };
  return (
    <Container fluid={true}>
      <Breadcrumbs mainTitle="User List" parent="Apps" title="User List" />
      <Row className="general-widget">
        <Col>
          <Card className={`o-hidden card`}>
            <CardHeader className="pb-0">
              <Row className="d-flex mb-2">
                <Col sm={3}>
                  <div className="position-relative ">
                    <div
                      className="position-absolute"
                      style={{ top: "10px", left: "10px", zoom: "0.8" }}
                    >
                      <Search color="#5C61F2" />
                    </div>
                    <Input
                      id="searchUsers"
                      name="searchUsers"
                      placeholder="Search by User Name"
                      value={keyword}
                      onChange={(e) => inputChangeHandler(e)}
                      style={{
                        paddingLeft: "35px",
                        borderColor: "#5C61F2",
                      }}
                    />
                  </div>
                </Col>
                <Col sm={4}>
                  <button
                    className="btn btn-primary btn-sm mx-1"
                    disabled={disableSearch}
                    onClick={() => fetchUsersList(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchUsersList(1, perPage, "");
                    }}
                  >
                    <X color="black" />
                  </button>
                </Col>
                <Col>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ float: "right" }}
                    onClick={() => setAddModal(true)}
                  >
                    <Plus size={22} />
                    Add User
                  </button>
                </Col>
              </Row>
              {/* <button className="btn btn-primary btn-sm" style={{ float: 'right' }} onClick={() => setAddModal(true)}>Add Meeting</button> */}
            </CardHeader>
            <CardBody>
              <DataTable
                className="data-tables theme-scrollbar"
                data={user}
                columns={datatableColumns}
                striped={true}
                pagination
                paginationServer
                paginationTotalRows={totalRows}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
                sortServer={true}
                onSort={sortFunction}
                progressPending={loading}
              />
            </CardBody>
          </Card>
        </Col>
      </Row>
      {addModal && (
        <Add
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
          roles={roles}
        />
      )}
      {editModal && (
        <Edit
          setEditModal={setEditModal}
          editModal={editModal}
          setReload={setReload}
          roles={roles}
          data={selected}
        />
      )}
    </Container>
  );
};
export default Index;
