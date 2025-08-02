import { useState, useEffect, useCallback } from 'react';
import RoleSelector from './RoleSelector';
import VirtualizedTable from './VirtualizedTable';
import { fetchRows } from '../api/mockApi';
import '../App.css';

const PAGE_SIZE = 200;

const ROLE_PERMISSIONS = {
  admin: { canExpand: true, canEdit: true },
  editor: { canExpand: true, canEdit: false },
  viewer: { canExpand: false, canEdit: false },
};

export default function App() {
  const [role, setRole] = useState(localStorage.getItem('app-role') || 'viewer');
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => { localStorage.setItem('app-role', role); }, [role]);

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    fetchRows(page, PAGE_SIZE).then(({ rows: newRows, total }) => {
      setRows(prev => [...prev, ...newRows]);
      setPage(p => p + 1);
      setHasMore(newRows.length > 0 && rows.length + newRows.length < total);
      setLoading(false);
    });
  }, [page, loading, rows.length]);

  useEffect(() => { if (rows.length === 0) loadMore(); }, [rows, loadMore]);

  return (
    <div>
      <h2>Virtualized Table (Role: <span style={{color:'blue'}}>{role}</span>)</h2>
      <RoleSelector role={role} setRole={setRole} />
      <div className="legend">
        <b>Permissions:</b>
        {role === "admin" && " View, Expand, Edit"}
        {role === "editor" && " View, Expand"}
        {role === "viewer" && " View only"}
      </div>
      <VirtualizedTable
        rows={rows}
        loadMore={loadMore}
        hasMore={hasMore}
        loading={loading}
        permissions={ROLE_PERMISSIONS[role]}
      />
    </div>
  );
}
