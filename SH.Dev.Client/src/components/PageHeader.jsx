function PageHeader({ title, subtitle }) {
    return (
        <header className="page-header-new">

            <div
                className="page-header-sparkles"
                aria-hidden="true"
            >
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
            </div>

            <h1 className="page-header-title">
                {title}
            </h1>

            {subtitle && (
                <p className="page-header-subtitle">
                    {subtitle}
                </p>
            )}

            <div
                className="page-header-decoration"
                aria-hidden="true"
            >
                <span />
                <span>✦</span>
                <span />
            </div>

        </header>
    );
}

export default PageHeader;