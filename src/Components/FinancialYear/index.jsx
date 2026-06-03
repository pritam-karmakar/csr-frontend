import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import { Card, Col, Container, Row, CardHeader, CardBody } from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";

import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { FormGroup, Label, Input } from "reactstrap";
import { paginationPerPage } from '../../Config/Config'
import Pagination from 'rc-pagination';
import {dateFormat} from '../../utils/utility'
import DataTable from 'react-data-table-component';

const Index = () => {

  const [candidate, setCandidate] = useState([]);
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [pageFilter, setPageFilter] = useState('');

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const datatableColumns = [
    {
      name: "Start Date",
      selector: (row) => dateFormat(row.startDate),
      accessor: "startDate",
      sortable: true,
      center: false
    },
    {
      name: "End Date",
      selector: (row) => dateFormat(row.endDate),
      accessor: "endDate",
      sortable: true,
      center: false
    },
    {
      name: "Year",
      selector: (row) => row.year,
      accessor: "year",
      sortable: true,
      center: false
    },
    {
      name: "Description",
      selector: (row) => row.description,
      accessor: "description",
      sortable: true,
      center: false
    }
  ]

  const fetchFY = async (page, size = perPage) => {
    setLoading(true);
    let url = `csr/financial-year?page=${page}&limit=${size}&`
    if (sortField != "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder != "") {
      url += `order=${sortOrder}`;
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

    fetchFY(1, perPage);
  }, [pageFilter, sortOrder]);

  const handlePageChange = page => {
    fetchFY(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchFY(page, newPerPage);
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

  return (
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="Financial Year"
        parent="Apps"
        title="Financial Year"
      />
      <Row className="general-widget">
        <Col>
          
          <Card className={`card advance-search`}>
            <CardHeader onClick={() => setOpenAdvanceSearch(!openAdvanceSearch)}>
              Advance Search
            </CardHeader>
            {openAdvanceSearch === true ? (
              <CardBody>
                <Formik
                  initialValues={{ year: ""}}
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
                            <Label className="col-form-label">Financial Year</Label>
                            <Field
                              type="text"
                              name="year"
                              className="form-control"
                            />
                            <ErrorMessage name="year" component="div" />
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

          </Card>
          <Card className={`o-hidden card`}>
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
    </Container>
  );
};
export default Index;
