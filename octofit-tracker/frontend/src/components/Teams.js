import { useApiData } from './useApiData';

export default function Teams() {
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/teams/`
    : 'http://localhost:8000/api/teams/';
  const { items, error } = useApiData('Teams', endpoint);

  return (
    <section>
      <h1 className="display-6 text-primary mb-3">Teams</h1>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>Name</th></tr></thead>
            <tbody>{items.map((item, index) => (
              <tr key={item.id || index}><td>{item.name}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div></div>
    </section>
  );
}
