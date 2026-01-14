import { useCallback, useEffect, useState } from "react";
import { initMeta, type IMeta } from "@/lib/api";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/utils/errorHandle";
import { useLoading } from "@/lib/hooks/useLoading";
import { userApi, userUpdateRoleApi, type IUser } from "@/lib/api/user";
import { Table, TableData, TableRow404, TableRowBody } from "@/components/Table";

interface Role {
  id: number;
  name: string;
}

const roles: Role[] = [
  { id: 1, name: "Admin" },
  { id: 2, name: "Seller" },
  { id: 3, name: "Pelanggan" },
];

export default function UserManagementPage() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [meta, setMeta] = useState<IMeta>(initMeta);
  const [selectedRoles, setSelectedRoles] = useState<{ [key: number]: number }>({});

  const { showLoading, hideLoading } = useLoading();

  const fetchUsers = useCallback(async () => {
    showLoading();
    try {
      const response = await userApi(meta.current_page, 10);
      setUsers(response.data);
      setMeta(response.meta || initMeta);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      hideLoading();
    }
  }, [showLoading, meta.current_page, hideLoading]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSelectRole = (userId: number, roleId: string) => {
    setSelectedRoles({
      ...selectedRoles,
      [userId]: parseInt(roleId),
    });
  };

  const handleUpdateRole = async (userId: number) => {
    const roleId = selectedRoles[userId];

    if (!roleId) return toast.error("Silakan pilih role terlebih dahulu");

    try {
      await userUpdateRoleApi(userId, roleId);

      const updatedRoles = { ...selectedRoles };

      delete updatedRoles[userId];
      
      setSelectedRoles(updatedRoles);

      fetchUsers();
      toast.success("Role pengguna berhasil diperbarui");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            <i className="fa-solid fa-users-gear text-primary me-2"></i>
            Manajemen User
          </h2>
          <p className="text-muted small mb-0">Kelola peran dan hak akses pengguna sistem Anda.</p>
        </div>
        <button
          className="btn btn-white border shadow-sm hover-shadow transition-all"
          onClick={fetchUsers}
        >
          <i className="fa-solid fa-arrows-rotate text-primary me-2"></i>
          Refresh Data
        </button>
      </div>

      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="table-responsive">
          <Table tableHeader={["Profil Pengguna", "Otoritas & Perubahan Role"]}>
            {users.length > 0 ? (
              users.map((user) => (
                <TableRowBody key={user.id}>
                  <TableData className="ps-4">
                    <div className="d-flex align-items-center">
                      <div
                        className="avatar-placeholder bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3"
                        style={{ width: "45px", height: "45px" }}
                      >
                        <i className="fa-solid fa-user-tie fa-lg"></i>
                      </div>
                      <div>
                        <div className="fw-bold text-dark mb-0">{user.display}</div>
                        <div className="text-muted small">
                          <i className="fa-solid fa-envelope me-1 small"></i> {user.email}
                        </div>
                      </div>
                    </div>
                  </TableData>

                  <TableData>
                    <div className="input-group input-group-sm border rounded-3 p-1 bg-light">
                      <span className="input-group-text bg-transparent border-0">
                        <i className="fa-solid fa-shield-halved text-muted small"></i>
                      </span>
                      <select
                        className="form-select border-0 bg-transparent shadow-none"
                        value={selectedRoles[user.id] || ""}
                        onChange={(e) => handleSelectRole(user.id, e.target.value)}
                      >
                        <option value="" disabled>
                          Pilih Role Baru...
                        </option>
                        {roles.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.name}
                          </option>
                        ))}
                      </select>
                      <button
                        className={`btn rounded-2 px-3 transition-all ${
                          !selectedRoles[user.id] ? "btn-light text-muted" : "btn-primary shadow-sm"
                        }`}
                        type="button"
                        onClick={() => handleUpdateRole(user.id)}
                        disabled={!selectedRoles[user.id]}
                      >
                        <i className="fa-solid fa-check-double me-1"></i> Simpan
                      </button>
                    </div>
                  </TableData>
                </TableRowBody>
              ))
            ) : (
              <TableRow404 colSpan={4} message="Belum ada data user tersedia." />
            )}
          </Table>
        </div>
      </div>
    </div>
  );
}
