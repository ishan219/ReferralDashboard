import "./Pagination.css";

function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    totalEntries,
    rowsPerPage,
  }) {
    const start =
      totalEntries === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  
    const end = Math.min(currentPage * rowsPerPage, totalEntries);
  
    return (
      <div className="pagination-container">
        <p className="pagination-text">
          Showing {start}-{end} of {totalEntries} entries
        </p>
  
        <div className="pagination-buttons">
          <button
            className="page-nav"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </button>
  
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              className={currentPage === index + 1 ? "active-page" : ""}
              key={index}
              onClick={() => onPageChange(index + 1)}
            >
              {index + 1}
            </button>
          ))}
  
          <button
            className="page-nav"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    );
  }
  
  export default Pagination;