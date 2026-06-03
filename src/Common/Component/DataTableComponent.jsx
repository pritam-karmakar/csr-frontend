import React from 'react';
import DataTable from 'react-data-table-component';

const DataTableComponent = ({ columns, data, totalRows, onPageChange, onPerPageChange, onSort }) => (
  <DataTable
    columns={columns}
    data={data}
    pagination
    paginationServer
    paginationTotalRows={totalRows}
    onChangePage={onPageChange}
    onChangeRowsPerPage={onPerPageChange}
    onSort={onSort}
  />
);

export default DataTableComponent;
