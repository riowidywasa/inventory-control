interface Ipagination {
  current_page: number;
  total_pages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination(props: Ipagination) {
  const { current_page, total_pages, onPageChange } = props;

  if (total_pages <= 1) return null;

  return (
    <nav className="mt-4 d-flex justify-content-center">
      <ul className="pagination shadow-sm custom-pagination">
        {/* Tombol Sebelumnya */}
        <li className={`page-item ${current_page === 1 ? "disabled" : ""}`}>
          <button
            className="page-link d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
            onClick={() => onPageChange(current_page - 1)}
            disabled={current_page === 1}
            title="Sebelumnya"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
        </li>

        {[...Array(total_pages)].map((_, i) => {
          const pageNumber = i + 1;
          return (
            <li 
              key={pageNumber} 
              className={`page-item ${current_page === pageNumber ? "active" : ""}`}
            >
              <button 
                className="page-link fw-bold d-flex align-items-center justify-content-center" 
                style={{ width: "40px", height: "40px" }}
                onClick={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            </li>
          );
        })}

        <li className={`page-item ${current_page === total_pages ? "disabled" : ""}`}>
          <button
            className="page-link d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
            onClick={() => onPageChange(current_page + 1)}
            disabled={current_page === total_pages}
            title="Selanjutnya"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </li>
      </ul>

    </nav>
  );
}