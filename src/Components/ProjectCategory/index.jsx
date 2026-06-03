import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import { Card, Col, Container, Row, CardHeader, CardBody } from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";

// import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
// import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import { useAppSelector } from "../../Redux/hooks";
import DataTable from "react-data-table-component";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Index = () => {
  // const verticals = useAppSelector((state) => state.common.verticals);
  const [candidate, setCandidate] = useState([]);
  // const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [pageFilter, setPageFilter] = useState("");

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [verticals, setVerticals] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");

  const datatableColumns = [
    {
      name: "Category Name",
      selector: (row) => row.name,
      accessor: "name",
      sortable: true,
      center: false,
      grow: 2,
    },
    {
      name: "Verticals Name",
      selector: (row) => row.varticals_name,
      accessor: "varticals_name",
      sortable: true,
      center: false,
      grow: 2,
    },
    {
      name: "Action",
      selector: (row) => (
        <>
          <button
            className="btn btn-primary btn-xs"
            onClick={() => {
              setSelected(row);
              setOpenEditModal(true);
            }}
          >
            Edit
          </button>
          {/* <button className="btn btn-danger btn-xs" onClick={() => deleteCategory(row)}>Delete</button> */}
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const fetchProjectCategory = async (page, size = perPage) => {
    setLoading(true);
    let url = `csr/project_category?page=${page}&limit=${size}&`;
    if (sortField != "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder != "") {
      url += `order=${sortOrder}&`;
    }
    const res = await axiosInstance.get(url + pageFilter);
    if (res.status) {
      setCandidate(res.data);
      setTotalRows(res.totalRows);
    }
    setLoading(false);
  };
  const deleteCategory = async (row) => {
    setLoading(true);
    let url = `csr/project_category/${row.id}`;
    const res = await axiosInstance.delete(url);
    if (res.status) {
      fetchProjectCategory(1, perPage);
    } else {
      toast.info(res.message);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProjectCategory(1, perPage);
  }, [pageFilter, sortOrder]);

  const handlePageChange = (page) => {
    fetchProjectCategory(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchProjectCategory(page, newPerPage);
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
    fetchProjectCategory(currentPage, perPage);
  }, [reload]);

  useEffect(() => {
    async function fetchVerticals() {
      const res = await axiosInstance.get("csr/vertical");
      if (res.status) {
        setVerticals(res.data);
      }
    }
    fetchVerticals();
  }, []);

  return (
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="Projects Category"
        parent="Apps"
        title="Projects Category"
      />
      <Row className="general-widget">
        <Col>
          <Card className={`o-hidden card`}>
            <CardHeader className="pb-0">
              <button
                className="btn btn-primary btn-sm"
                style={{ float: "right" }}
                onClick={() => setAddModal(true)}
              >
                Add Project Category
              </button>
            </CardHeader>
            <CardBody>
              <DataTable
                className="data-tables theme-scrollbar"
                data={candidate}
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
          verticals={verticals}
        ></Add>
      )}
      {openEditModal && (
        <Edit
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
          verticals={verticals}
        />
      )}
    </Container>
  );
};
export default Index;
