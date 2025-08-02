export default function RoleSelector({ role, setRole }) {
  return (
    <div className="role-selector">
      <label>User Role: </label>
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="admin">Admin (full)</option>
        <option value="editor">Editor (expand only)</option>
        <option value="viewer">Viewer (view only)</option>
      </select>
    </div>
  );
}
