import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import { Card, Col, Container, Row, CardHeader, CardBody,Badge } from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";

// import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
// import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from '../../Config/Config'
import Add from './add';
import Edit from './edit'
// import View from './view'
import { useAppSelector } from '../../Redux/hooks'
import { dateFormat, dateFormatUTC, truncateString } from '../../utils/utility'
import DataTable from 'react-data-table-component';

const Index = () => {
    const ImageUrl = 'https://lanjigrah-csr-dcf22d808bc6.herokuapp.com/'
  const verticals = useAppSelector((state) => state.common.verticals);
  const [candidate, setCandidate] = useState([]);
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [pageFilter, setPageFilter] = useState('');

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [addModal, setAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState('')
  const datatableColumns = [
    {
      name: "ESGS Name",
      selector: (row) => row.name,
      accessor: "name",
      sortable: true,
      center: false,
      grow: 1
    },
    {
      name: "Image",
      selector: (row) => (
        <img src={ImageUrl +row.image_path} class="img-thumbnail" />
        
    ),
      accessor: "image_path",
      sortable: true,
      center: false,
      grow: 1
    },
    {
      name: "Short Description",
      selector: (row) => row.short_description ?? 'N/A',
      accessor: "short_description",
      sortable: true,
      center: false,
      grow: 1
    },
    {
      name: "Long Description",
      selector: (row) => row.long_description ?? 'N/A',
      accessor: "long_description",
      sortable: true,
      center: false,
      grow: 1
    },
    {
      name: "Action",
      selector: (row) => (
        <div className="gap-2 d-flex">
          <button className="btn btn-primary btn-xs" onClick={() => { setSelected(row); setOpenEditModal(true) }}>Edit</button>{'     '}
          {/* <a href={`${process.env.PUBLIC_URL}/shg/${row.id}`}>
  <button  className="btn btn-primary btn-xs">
  View Details
  </button>
</a> */}
           
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      grow:2
    }
  ]


  const fetchEsgsList = async (page, size = perPage) => {
    setLoading(true);
    let url = `csr/esgs-list?page=${page}&limit=${size}&`;
    if (sortField != "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder != "") {
      url += `order=${sortOrder}&`;
    }
    const res = await axiosInstance.get(
      url + pageFilter
    );
    if (res.status) {
      setCandidate(res.data);
      setTotalRows(res.totalRows);
    }
    setLoading(false);
  }

  useEffect(() => {

    fetchEsgsList(1, perPage);
  }, [pageFilter, sortOrder]);

  const handlePageChange = page => {
    fetchEsgsList(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchEsgsList(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    console.log(selectedColumn, sortDirection, sortedRows)
    let orders = {
      "asc": "ascending",
      "desc": "descending",
    }
    setSortField(selectedColumn.accessor);
    setSortOrder(orders[sortDirection]);
  }
  useEffect(() => {
    fetchEsgsList(currentPage, perPage);
  }, [reload]);

  console.log("esgs",candidate);
  
  return (
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="ESGS"
        parent="Apps"
        title="ESGS"
      />
      <Row className="general-widget">
        <Col>

          {/* <Card className={`card advance-search`}>
            <CardHeader onClick={() => setOpenAdvanceSearch(!openAdvanceSearch)}>
              Advance Search
            </CardHeader>
            {openAdvanceSearch === true ? (
              <CardBody>
                <Formik
                  initialValues={{ stakeholder: "" }}
                  // validationSchema={validationSchema}
                  onSubmit={async (values, { setSubmitting }) => {
                    let newValue = '';
                    Object.keys(values).forEach((key, index) => {
                      if (values[key] !== "") {
                        if (index > 0 && newValue !== '') {
                          newValue += '&'
                        }
                        // newValue[key] = values[key];
                        newValue += `${key}=${values[key]}`
                      }
                    });

                    setPageFilter(newValue)
                  }}
                >
                  {({ isSubmitting, setFieldValue }) => (
                    <FormikForm>
                      <Row className="general-widget">

                        <Col sm="6" lg="3">
                          <FormGroup>
                            <Label className="col-form-label">Stakeholder Name</Label>
                            <Field
                              type="text"
                              name="stakeholder"
                              className="form-control"
                            />
                            <ErrorMessage name="stakeholder" component="div" />
                          </FormGroup>
                        </Col>

                      </Row>

                      <div style={{
                        display: 'flex',
                        gap: '10px',
                        justifyContent: 'flex-end'
                      }}>
                        <button
                          type="submit"
                          className="d-block  mt-2 btn btn-primary"
                          disabled={isSubmitting}
                        >
                          Search
                        </button>

                      </div>
                    </FormikForm>
                  )}
                </Formik>
              </CardBody>
            ) : null}

          </Card> */}
          <Card className={`o-hidden card`}>
            <CardHeader className="pb-0">
              <button className="btn btn-primary btn-sm" style={{ float: 'right' }} onClick={() => setAddModal(true)}>Add ESGS</button>
            </CardHeader>
            <CardBody>
              <DataTable
                className='data-tables theme-scrollbar'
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
      {addModal && <Add setAddModal={setAddModal} addModal={addModal} setReload={setReload}/>}
      {openEditModal && <Edit setOpenModal={setOpenEditModal} openModal={openEditModal} setReload={setReload} data={selected} />}
      {/* {openViewModal && <View setOpenModal={setOpenViewModal} openModal={openViewModal} setReload={setReload} data={selected} />} */}
    </Container>
  );
};
export default Index;
