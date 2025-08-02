import { useState } from 'react';
import ExpandedRowDetails from './ExpandedRowDetails';

export default function TableRow({
  user,
  canExpand,
  canEdit,
  expanded,
  onToggleExpand,
  isFocused,
  style,
  onUpdateUser, 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);

  const handleSave = () => {
    onUpdateUser({ ...user, name: editName, email: editEmail });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(user.name);
    setEditEmail(user.email);
    setIsEditing(false);
  };

  return (
    <div
      tabIndex={0}
      className={`table-row${isFocused ? ' focused' : ''}${expanded ? ' expanded' : ''}`}
      style={{ ...style }}
      onKeyDown={e => {
        if (e.key === 'Enter' && canExpand && !isEditing) onToggleExpand();
      }}
      onClick={() => {
        
        if (canExpand && !isEditing) onToggleExpand();
      }}
    >
      
      <div className="cell">{user.id}</div>

      
      <div className="cell">
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={e => setEditName(e.target.value)}
            onClick={e => e.stopPropagation()}
          />
        ) : (
          user.name
        )}
      </div>

      
      <div className="cell">
        {isEditing ? (
          <input
            type="email"
            value={editEmail}
            onChange={e => setEditEmail(e.target.value)}
            onClick={e => e.stopPropagation()}
          />
        ) : (
          user.email
        )}
      </div>

      
      <div className="cell">{user.status}</div>

      
      <div className="cell">{user.meta.department}</div>

      
      <div className="cell" style={{ minWidth: 120 }}>
        {canEdit && (
          <>
            {isEditing ? (
              <>
                <button onClick={e => { e.stopPropagation(); handleSave(); }}>
                  Save
                </button>
                <button onClick={e => { e.stopPropagation(); handleCancel(); }}>
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={e => { e.stopPropagation(); setIsEditing(true); }}>
                Edit
              </button>
            )}
          </>
        )}
      </div>

      
      {expanded && canExpand && (
        <div className="details-row">
          <ExpandedRowDetails id={user.id} />
        </div>
      )}
    </div>
  );
}
