import { useApiData } from './useApiData';

export default function Activities() {
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/activities/`
    : 'http://localhost:8000/api/activities/';
  const { items, error } = useApiData('Activities', endpoint);

  return (
    <section>
      <h1 className="display-6 text-primary mb-3">Activities</h1>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>Activity</th><th>Duration</th><th>Calories</th></tr></thead>
            <tbody>{items.map((item, index) => (
              <tr key={item.id || index}><td>{item.activity_type}</td><td>{item.duration_minutes} min</td><td>{item.calories}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div></div>
    </section>
  );
}
