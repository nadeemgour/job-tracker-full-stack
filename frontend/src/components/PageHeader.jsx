function PageHeader({ title, description, children }) {
    return (
        <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2>{title}</h2>
                <p className="text-muted mb-0">{description}</p>
            </div>
            {children}
        </div>
    );
}

export default PageHeader;