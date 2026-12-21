import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";

function AdminLayout() {

    const [isOpen, setIsOpen] = useState(false);

    function openSidebar() {
        setIsOpen(true);
    }

    function closeSidebar() {
        setIsOpen(false);
    }

    // Mobile sidebar keyboard accessibility

useEffect(() => {

    if (!isOpen) return;

    const sidebar = document.getElementById(
        "adminSidebar"
    );

    const menuButton = document.querySelector(
        ".admin-header-menu"
    );

    const closeButton = sidebar?.querySelector(
        ".admin-sidebar-close"
    );

    closeButton?.focus();

    function handleKeyDown(event) {

        if (event.key === "Escape") {

            setIsOpen(false);
            return;
        }

        if (event.key !== "Tab" || !sidebar) {
            return;
        }

        const focusableElements = Array.from(
            sidebar.querySelectorAll(
                'a[href], button:not([disabled])'
            )
        ).filter(element =>
            element.getClientRects().length > 0
        );

        const firstElement = focusableElements[0];

        const lastElement =
            focusableElements[
                focusableElements.length - 1
            ];

        if (!firstElement || !lastElement) {
            return;
        }

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();
            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();
            firstElement.focus();

        }
    }

    window.addEventListener(
        "keydown",
        handleKeyDown
    );

    return () => {

        window.removeEventListener(
            "keydown",
            handleKeyDown
        );

        if (
            window.matchMedia(
                "(max-width: 991.98px)"
            ).matches
        ) {
            menuButton?.focus();
        }
    };

}, [isOpen]);


    // Reset mobile sidebar when switching to desktop

    useEffect(() => {

        const desktopQuery = window.matchMedia(
            "(min-width: 992px)"
        );

        function handleScreenChange(event) {

            if (event.matches) {
                setIsOpen(false);
            }
        }

        desktopQuery.addEventListener(
            "change",
            handleScreenChange
        );

        return () => {
            desktopQuery.removeEventListener(
                "change",
                handleScreenChange
            );
        };

    }, []);


    return (
        <div className="admin-layout">

            <AdminSidebar
                isOpen={isOpen}
                onClose={closeSidebar}
            />

            {isOpen && (

                <div
                    className="admin-overlay"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />

            )}

            <div
                className="admin-main"
                inert={isOpen ? true : undefined}
            >

                <AdminHeader
                    isOpen={isOpen}
                    onMenuClick={openSidebar}
                />

                <div className="admin-content">

                    <Outlet />

                </div>

            </div>

        </div>
    );
}

export default AdminLayout;