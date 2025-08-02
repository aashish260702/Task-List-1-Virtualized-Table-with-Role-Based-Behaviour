import { useEffect, useState } from 'react';
import { fetchUserDetails } from '../api/mockApi';
import Loader from './Loader';

export default function ExpandedRowDetails({ id }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    let mounted = true;
    setDetails(null);
    fetchUserDetails(id).then(data => mounted && setDetails(data));
    return () => { mounted = false };
  }, [id]);

  if (!details) return <Loader />;

  return (
    <div className="expanded-details">
      <div>Hobbies: {details.hobbies.join(', ')}</div>
      <div>Favorite Color: {details.favoriteColor}</div>
    </div>
  );
}
