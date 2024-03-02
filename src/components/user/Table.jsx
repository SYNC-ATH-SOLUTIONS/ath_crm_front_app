import React from "react";

const Table = ({ data, columns, statusHeader, statusOptions }) => {
  return (
    <div>
      <div className="table-responsive small">
        <table className="table table-striped table-sm">
          <thead>
            <tr>
              <th scope="col">
                <input type="checkbox" />
              </th>
              {columns.map((column, index) => (
                <th key={index} scope="col">
                  {column}
                </th>
              ))}
               <th>{statusHeader}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td>
                  <input type="checkbox" />
                </td>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
                <td>
                  <select className="form-select form-select-sm">
                    {statusOptions.map((status, statusIndex) => (
                      <option key={statusIndex} value={`status${statusIndex}`}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <i className="bi bi-telephone"></i>
                </td>
                <td>
                  <i className="bi bi-eye"></i>
                </td>
                <td>
                  <i className="bi bi-trash"></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
