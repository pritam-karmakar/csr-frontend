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
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const Index = () => {
  const verticals = useAppSelector((state) => state.common.verticals);
  const [pageFilter, setPageFilter] = useState("");
  const [roles, setRoles] = useState([]);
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

  const datatableColumns = [
    {
      name: "Role Name",
      selector: (row) => row.roleName,
      accessor: "roleName",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Status",
      selector: (row) =>
        row.status ? (
          <h5>
            <span className="badge rounded-5 text-bg-success">Active</span>
          </h5>
        ) : (
          <h5>
            <span className="badge rounded-5 text-bg-danger">Inactive</span>
          </h5>
        ),
      accessor: "status",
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
                  const deleteRole = async () => {
                    const response = await axiosInstance.put(
                      "admin/delete_role",
                      {
                        "roleId": row.roleId,
                        "isDeleted": true,
                      }
                    );
                    console.log(response);
                    if (response.status) {
                      toast.success("Role deleted successfully");
                      const n = Math.random(0, 999);
                      setReload(n);
                    }
                  };
                  deleteRole();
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

  const fetchRolesList = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `admin/get_role_list?page=${page}&limit=${size}`;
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
      setRoles(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRolesList(1, perPage);
  }, [pageFilter, sortOrder, reload]);

  useEffect(() => {
    fetchRolesList(currentPage, perPage);
  }, [reload]);

  const handlePageChange = (page) => {
    console.log("page", page);

    fetchRolesList(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchRolesList(page, newPerPage);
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

  // const inputChangeHandler = (e) => {
  //   setKeyword(e.target.value);
  //   if (e.target.value !== "") {
  //     setdisableSearch(false);
  //   } else {
  //     setdisableSearch(true);
  //   }
  // };
  return (
    <Container fluid={true}>
      <Breadcrumbs mainTitle="Role List" parent="Apps" title="Role List" />
      <Row className="general-widget">
        <Col>
          <Card className={`o-hidden card`}>
            <CardHeader className="pb-0">
              <Row className="d-flex mb-2">
                {/* <Col sm={3}>
                  <div className="position-relative ">
                    <div
                      className="position-absolute"
                      style={{ top: "10px", left: "10px", zoom: "0.8" }}
                    >
                      <Search color="#5C61F2" />
                    </div>
                    <Input
                      id="searchRoles"
                      name="searchRoles"
                      placeholder="Search by Role Name"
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
                    onClick={() => fetchRolesList(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchRolesList(1, perPage, "");
                    }}
                  >
                    <X color="black" />
                  </button>
                </Col> */}
                <Col>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ float: "right" }}
                    onClick={() => setAddModal(true)}
                  >
                    <Plus size={22} />
                    Add role
                  </button>
                </Col>
              </Row>
              {/* <button className="btn btn-primary btn-sm" style={{ float: 'right' }} onClick={() => setAddModal(true)}>Add Meeting</button> */}
            </CardHeader>
            <CardBody>
              <DataTable
                className="data-tables theme-scrollbar"
                data={roles}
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
        />
      )}
      {editModal && (
        <Edit
          setEditModal={setEditModal}
          editModal={editModal}
          setReload={setReload}
          data={selected}
        />
      )}
    </Container>
  );
};
export default Index;
