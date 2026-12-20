import { useApiData } from './useApiData';

export default function Users() {
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/users/`
    : 'http://localhost:8000/api/users/';
  const { items, error } = useApiData('Users', endpoint);

  return (
    <section>
      <h1 className="display-6 text-primary mb-3">Users</h1>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>Name</th><th>Email</th><th>Team</th></tr></thead>
            <tbody>{items.map((item, index) => (
              <tr key={item.id || index}><td>{item.name}</td><td>{item.email}</td><td>{item.team}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div></div>
    </section>
  );
}
