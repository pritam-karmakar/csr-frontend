import React, { Fragment, useEffect, useState } from 'react';
import { Card, CardHeader, Col, Container, Row, CardBody } from 'reactstrap';
import { Breadcrumbs } from '../../AbstractElements';
import axiosInstance from "../../Services/AxiosInstance";
import { paginationPerPage } from '../../Config/Config'
import Add from './add';
import Edit from "./edit";
import DataTable from 'react-data-table-component';

const Index = () => {

  const [blocks, setBlocks] = useState([])
  const [addModal, setAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState('')

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const datatableColumns = [
    {
      name: "Grampanchayat Name",
      selector: (row) => row.grampanchayatName,
      accessor: "grampanchayatName",
      sortable: true,
      center: false,
      grow: 2
    },
    {
      name: "Status",
      selector: (row) => row.status ? 'Active' : 'Inactive',
      accessor: "status",
      sortable: true,
      center: false
    },

    {
      name: "Action",
      cell: (row) => (
        <>
          <button className="btn btn-primary btn-xs" onClick={() => { setSelected(row); setOpenEditModal(true) }}>Edit</button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    }
  ]

  async function fetchBlock(page, size = perPage) {
    setLoading(true);
    let url = `lrms/grampanchayat?page=${page}&limit=${size}&`
    if (sortField != "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder != "") {
      url += `order=${sortOrder}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      setBlocks(res.data);
      setTotalRows(res.totalRows);
    }
    setLoading(false);
  }
  const handlePageChange = page => {
    fetchBlock(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchBlock(page, newPerPage);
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
    fetchBlock(currentPage, perPage);
  }, [reload, sortOrder]);

  return (
    <Fragment>
      <Breadcrumbs mainTitle="Grampanchayat List" parent="Apps" title="Grampanchayat" />
      <Container fluid={true}>
        <Row>
          <Col sm="12">
            <Card>
              <CardHeader className="pb-0">
                <button className="btn btn-primary btn-sm" style={{float:'right'}} onClick={()=>setAddModal(true)}>Add Grampanchayat</button>
              </CardHeader>
              <CardBody>
                
              <DataTable
                  className='data-tables theme-scrollbar'
                  data={blocks}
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
      {addModal && <Add setAddModal={setAddModal} addModal={addModal} setReload={setReload}></Add>}
      {openEditModal && <Edit setOpenModal={setOpenEditModal} openModal={openEditModal} setReload={setReload} data={selected}/>}
    </Fragment>
  );
};
export default Index;