
function PageHeader({ title, subtitle }) {
    return (
        <header className="page-header">
            <h1 className="fw-bold">{title}</h1>

            {subtitle && (
                <p className="text-muted-custom fs-5 mb-0">
                    {subtitle}
                </p>
            )}
        </header>
    );
}

export default PageHeader;
