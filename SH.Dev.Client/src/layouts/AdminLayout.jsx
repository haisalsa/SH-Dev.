
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, User } from "lucide-react";

import AdminSidebar from "../components/admin/AdminSidebar";

function AdminLayout() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="admin-layout">
            <AdminSidebar
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />

            {isOpen && (
                <div
                    className="admin-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <div className="admin-main">
                <header className="admin-header">
                    <div className="d-flex align-items-center gap-3">
                        <button
                            className="btn text-light d-lg-none"
                            onClick={() => setIsOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <Menu size={24} />
                        </button>

                        <span>Portfolio Management</span>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <User size={20} />
                        <span>Admin</span>
                    </div>
                </header>

                <div className="admin-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default AdminLayout;
