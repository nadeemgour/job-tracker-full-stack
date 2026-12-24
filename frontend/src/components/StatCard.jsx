function StatCard({ title, count, color }) {
    return (
        <div className="col-md-4 col-lg-3 mb-3">
            <div className="card shadow-sm">
                <div className="card-body">
                    <h6 className="text-muted">{title}</h6>
                    <h3 className={`text-${color}`}>{count}</h3>
                </div>
            </div>
        </div>
    );
}

export default StatCard;