import { useApiData } from './useApiData';

export default function Workouts() {
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/workouts/`
    : 'http://localhost:8000/api/workouts/';
  const { items, error } = useApiData('Workouts', endpoint);

  return (
    <section>
      <h1 className="display-6 text-primary mb-3">Workouts</h1>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>Name</th><th>Description</th><th>Difficulty</th></tr></thead>
            <tbody>{items.map((item, index) => (
              <tr key={item.id || index}><td>{item.name}</td><td>{item.description}</td><td>{item.difficulty}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div></div>
    </section>
  );
}
