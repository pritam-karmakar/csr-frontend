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
  const [modules, setModules] = useState([]);
  const [subModule, setSubModule] = useState([]);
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
      name: "Sub-Module Name",
      selector: (row) => row.SubModuleName,
      accessor: "subModuleName",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Slug",
      selector: (row) => row.slug,
      accessor: "slug",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Module Name",
      selector: (row) =>
        modules.find((module) => module.moduleId === row.moduleId)?.moduleName,
      accessor: "moduleName",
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
                  const deleteSubModule = async () => {
                    const response = await axiosInstance.put(
                      "admin/delete_sub_module",
                      {
                        subModuleId: row.subModuleId,
                        isDeleted: true,
                      }
                    );
                    console.log(response);
                    if (response.status) {
                      toast.success("Sub-Module deleted successfully");
                      const n = Math.random(0, 999);
                      setReload(n);
                    }
                  };
                  deleteSubModule();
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

  const fetchSubModuleList = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `admin/get_sub_module_list?page=${page}&limit=${size}`;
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
      setSubModule(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  };

  const fetchModuleList = async () =>
    // page,
    // size = perPage,
    // searchKeyword = keyword
    {
      setLoading(true);
      let url = `admin/get_module_list?`;
      // let url = `admin/get_module_list?page=${page}&limit=${size}`;
      // if (sortField != "") {
      //   url += `&sort=${sortField}`;
      // }
      // if (sortOrder != "") {
      //   url += `&order=${sortOrder}`;
      // }
      // if (searchKeyword !== "") {
      //   url += `&keyword=${searchKeyword}`;
      // } else {
      //   setdisableSearch(true);
      // }
      const res = await axiosInstance.get(url);
      if (res.status) {
        setModules(res.data);
        // setTotalRows(res.count);
      }
      setLoading(false);
    };

  const handlePageChange = (page) => {
    fetchSubModuleList(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchSubModuleList(page, newPerPage);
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

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };

  useEffect(() => {
    fetchSubModuleList(currentPage, perPage);
    fetchModuleList();
  }, [pageFilter, sortOrder, reload, currentPage]);

  return (
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="Sub-Module List"
        parent="Apps"
        title="Sub-Module List"
      />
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
                      id="searchSubModules"
                      name="searchSubModules"
                      placeholder="Search by Sub-Module Name"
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
                    onClick={() => fetchSubModuleList(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchSubModuleList(1, perPage, "");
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
                    Add Sub-Module
                  </button>
                </Col>
              </Row>
              {/* <button className="btn btn-primary btn-sm" style={{ float: 'right' }} onClick={() => setAddModal(true)}>Add Meeting</button> */}
            </CardHeader>
            <CardBody>
              <DataTable
                className="data-tables theme-scrollbar"
                data={subModule}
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
          modules={modules}
        />
      )}
      {editModal && (
        <Edit
          setEditModal={setEditModal}
          editModal={editModal}
          setReload={setReload}
          modules={modules}
          data={selected}
        />
      )}
    </Container>
  );
};
export default Index;
