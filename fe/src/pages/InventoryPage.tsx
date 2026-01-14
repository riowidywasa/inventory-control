import React, { useCallback, useEffect, useState } from "react";
import api, { initMeta, type IMeta } from "@/lib/api";
import Swal from "sweetalert2";
import { getErrorMessage } from "@/lib/utils/errorHandle";
import { toast } from "react-toastify";
import { useLoading } from "@/lib/hooks/useLoading";
import { productApi, productCreateApi, type IProduct } from "@/lib/api/product";
import Pagination from "@/components/Pagination";
import { Table, TableData, TableRow404, TableRowBody } from "@/components/Table";

export default function InventoryPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [meta, setMeta] = useState<IMeta>(initMeta);
  const { showLoading, hideLoading } = useLoading();

  const fetchProducts = useCallback(
    async (page: number = 1) => {
      showLoading();
      try {
        const response = await productApi(page, 5);
        setProducts(response.data || []);
        setMeta(response.meta || initMeta);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        hideLoading();
      }
    },
    [showLoading, hideLoading]
  );

  useEffect(() => {
    fetchProducts(meta.current_page);
  }, [fetchProducts, meta.current_page]);

  const handleSell = async (product: IProduct) => {
    const { value: quantity } = await Swal.fire({
      title: `Jual ${product.name}`,
      text: `Sisa stok: ${product.stock}`,
      input: "number",
      inputLabel: "Masukkan jumlah yang ingin dijual",
      inputAttributes: { min: "1" },
      showCancelButton: true,
      confirmButtonText: "Jual Sekarang",
      cancelButtonText: "Batal",
    });

    if (!quantity) return;

    const qtyInput = parseInt(quantity);

    if (qtyInput > product.stock)
      return Swal.fire("Ditolak", "Jumlah jual melebihi sisa stok!", "warning");

    showLoading();
    try {
      await api.post(`/products/${product.id}/sell`, { quantity: qtyInput });

      await fetchProducts();
      Swal.fire("Sukses", "Produk berhasil dijual", "success");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      hideLoading();
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">
          <i className="fa-solid fa-boxes-stacked text-primary me-2"></i>
          Manajemen Inventaris
        </h2>
        <span className="badge bg-soft-primary text-primary border border-primary px-3 py-2">
          Total Barang: {meta.total}
        </span>
      </div>

      <div className="card border-0 shadow-sm mb-3">
        <div className="card-header bg-white border-bottom py-3">
          <h5 className="card-title mb-0 fw-bold">
            <i className="fa-solid fa-plus-circle me-2 text-success"></i>
            Tambah Barang Baru
          </h5>
        </div>
        <FormFIlter
          fetchProducts={fetchProducts}
          showLoading={showLoading}
          hideLoading={hideLoading}
        />
      </div>

      <div className="card border-0 shadow-sm overflow-hidden">
        <Table tableHeader={["Nama Barang", "Harga", "Sisa Stok", "Aksi"]}>
          {products.length > 0 ? (
            products.map((product) => (
              <TableRowBody key={product.id}>
                <TableData className="ps-4">
                  <div className="d-flex align-items-center">
                    <div className="bg-light rounded-circle p-2 me-3 text-primary">
                      <i className="fa-solid fa-box fa-fw"></i>
                    </div>
                    <span className="fw-bold text-dark">{product.name}</span>
                  </div>
                </TableData>

                <TableData>
                  <span className="text-muted small">Rp</span>{" "}
                  <span className="fw-semibold">
                    {Number(product.price).toLocaleString("id-ID")}
                  </span>
                </TableData>

                <TableData>
                  <div
                    className={`badge rounded-pill px-3 py-2 ${
                      product.stock > 5
                        ? "bg-success-subtle text-success border border-success"
                        : "bg-warning-subtle text-dark border border-warning"
                    }`}
                  >
                    <i
                      className={`fa-solid ${
                        product.stock > 5 ? "fa-check-circle" : "fa-exclamation-triangle"
                      } me-1`}
                    ></i>
                    {product.stock} Unit
                  </div>
                </TableData>

                <TableData>
                  <button
                    className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold"
                    onClick={() => handleSell(product)}
                  >
                    <i className="fa-solid fa-hand-holding-dollar me-1"></i> Jual
                  </button>
                </TableData>
              </TableRowBody>
            ))
          ) : (
            <TableRow404 colSpan={4} message="Belum ada data barang tersedia." />
          )}
        </Table>
      </div>

      <div className="d-flex justify-content-center">
        <Pagination
          total_pages={meta.total_pages}
          current_page={meta.current_page}
          onPageChange={(page) => setMeta({ ...meta, current_page: page })}
        />
      </div>
    </div>
  );
}

interface IformFilterProps {
  fetchProducts: () => void;
  showLoading: () => void;
  hideLoading: () => void;
}
function FormFIlter(props: IformFilterProps) {
  const { fetchProducts, showLoading, hideLoading } = props;
  const handleAddProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    showLoading();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name") as string,
      stock: Number(formData.get("stock")),
      price: Number(formData.get("price")),
    };

    try {
      await productCreateApi(payload);
      fetchProducts();
      form.reset();
      toast.success("Barang baru telah ditambahkan");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      hideLoading();
    }
  };
  return (
    <div className="card-body p-4">
      <form onSubmit={handleAddProduct} className="row g-3">
        <div className="col-md-4">
          <label className="form-label small fw-bold text-muted text-uppercase">Nama Barang</label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <i className="fa-solid fa-tag text-muted"></i>
            </span>
            <input
              type="text"
              name="name"
              className="form-control bg-light border-start-0"
              placeholder="Contoh: Laptop"
            />
          </div>
        </div>
        <div className="col-md-3">
          <label className="form-label small fw-bold text-muted text-uppercase">Harga (Rp)</label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <i className="fa-solid fa-money-bill-wave text-muted"></i>
            </span>
            <input
              type="number"
              name="price"
              className="form-control bg-light border-start-0"
              placeholder="0"
            />
          </div>
        </div>
        <div className="col-md-3">
          <label className="form-label small fw-bold text-muted text-uppercase">Stok Awal</label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <i className="fa-solid fa-cubes text-muted"></i>
            </span>
            <input
              type="number"
              name="stock"
              className="form-control bg-light border-start-0"
              placeholder="0"
            />
          </div>
        </div>
        <div className="col-md-2 d-flex align-items-end">
          <button type="submit" className="btn btn-success w-100 fw-bold shadow-sm">
            <i className="fa-solid fa-floppy-disk me-2"></i> Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
