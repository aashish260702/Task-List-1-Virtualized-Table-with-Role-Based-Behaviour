import { useRef, useEffect, useState, useCallback } from 'react';
import TableRow from './TableRow';
import GroupHeader from './GroupHeader';
import Loader from './Loader';

const ROW_HEIGHT = 40; 
const BUFFER = 8; 

function groupBy(data, key) {
  return data.reduce((acc, item) => {
    (acc[item[key]] = acc[item[key]] || []).push(item);
    return acc;
  }, {});
}

export default function VirtualizedTable({
  rows,
  loadMore,
  hasMore,
  loading,
  permissions,
}) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [expandedRows, setExpandedRows] = useState({});
  const [focusedIdx, setFocusedIdx] = useState(null);
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [userRows, setUserRows] = useState(rows);

  
  useEffect(() => {
    setUserRows(rows);
  }, [rows]);

  
  const handleUpdateUser = useCallback(
    (updatedUser) => {
      setUserRows((prevRows) =>
        prevRows.map((u) => (u.id === updatedUser.id ? updatedUser : u))
      );
    },
    [setUserRows]
  );

  
  const groupField = 'status';

  
  const grouped = groupBy(userRows, groupField);
  const groups = Object.keys(grouped);

  
  const visualRows = [];
  groups.forEach((grp) => {
    visualRows.push({
      type: 'group',
      group: grp,
      count: grouped[grp].length,
    });
    if (!collapsedGroups[grp]) {
      grouped[grp].forEach((user) => visualRows.push({ type: 'row', user }));
    }
  });

  const totalRows = visualRows.length;
  const containerHeight = 600; 
  const visibleRowCount = Math.ceil(containerHeight / ROW_HEIGHT) + BUFFER;

  
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - BUFFER
  );
  const endIndex = Math.min(totalRows, startIndex + visibleRowCount);

  
  useEffect(() => {
    if (
      hasMore &&
      endIndex + 10 > totalRows &&
      !loading
    ) {
      loadMore();
    }
  }, [endIndex, totalRows, hasMore, loading, loadMore]);

  
  useEffect(() => {
    if (focusedIdx !== null && containerRef.current) {
      
      const node = containerRef.current.querySelector(
        `[data-idx="${focusedIdx}"]`
      );
      if (node) {
        node.focus();
      }
    }
  }, [focusedIdx, startIndex, endIndex]);

  
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      setFocusedIdx((i) =>
        i === null ? startIndex : Math.min(i + 1, endIndex - 1)
      );
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      setFocusedIdx((i) => (i === null ? startIndex : Math.max(i - 1, startIndex)));
      e.preventDefault();
    }
  };

  return (
    <div
      className="virtual-table"
      ref={containerRef}
      style={{ height: containerHeight, overflowY: 'auto', position: 'relative' }}
      onScroll={(e) => setScrollTop(e.target.scrollTop)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Virtualized User Data Table"
      role="table"
    >
      
      <div
        className="table-header"
        style={{ position: 'sticky', top: 0, background: '#eef', zIndex: 3 }}
        role="rowgroup"
      >
        <div className="cell" role="columnheader">ID</div>
        <div className="cell" role="columnheader">Name</div>
        <div className="cell" role="columnheader">Email</div>
        <div className="cell" role="columnheader">Status</div>
        <div className="cell" role="columnheader">Department</div>
        <div
          className="cell"
          style={{ minWidth: 120 }}
          role="columnheader"
          aria-label="Edit Actions"
        >
          Actions
        </div>
      </div>

      
      <div
        style={{ height: `${startIndex * ROW_HEIGHT}px`, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      
      {visualRows.slice(startIndex, endIndex).map((row, idx) =>
        row.type === 'group' ? (
          <GroupHeader
            key={`group-${row.group}`}
            group={row.group}
            expanded={!collapsedGroups[row.group]}
            count={row.count}
            toggle={() =>
              setCollapsedGroups((s) => ({ ...s, [row.group]: !s[row.group] }))
            }
          />
        ) : (
          <TableRow
            key={row.user.id}
            user={row.user}
            canExpand={permissions.canExpand}
            canEdit={permissions.canEdit}
            expanded={!!expandedRows[row.user.id]}
            onToggleExpand={() =>
              setExpandedRows((r) => ({ ...r, [row.user.id]: !r[row.user.id] }))
            }
            isFocused={focusedIdx === idx + startIndex}
            style={{ height: ROW_HEIGHT }}
            data-idx={idx + startIndex}
            onUpdateUser={handleUpdateUser}
          />
        )
      )}

      
      <div
        style={{ height: `${(totalRows - endIndex) * ROW_HEIGHT}px`, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      
      {loading && <Loader />}

      
      {!hasMore && (
        <div className="table-footer" aria-live="polite" style={{ padding: 8, textAlign: 'center', fontStyle: 'italic' }}>
          No more data
        </div>
      )}
    </div>
  );
}
