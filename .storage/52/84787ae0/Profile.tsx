import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://uwlnqwjkbtqoeenihdlw.supabase.co', 'YOUR_SUPABASE_ANON_KEY');

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserDetails = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) setError(error.message);
      else setUser(data.user);
    };

    fetchUserDetails();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setError(error.message);
    else window.location.reload(); // Redirect to login page
  };

  const handleShareReport = () => {
    if (user) {
      const reportLink = `https://yourapp.com/report/${user.id}`;
      navigator.clipboard.writeText(reportLink);
      alert('Report link copied to clipboard!');
    }
  };

  return (
    <div className="profile-container">
      <h1>Profile</h1>
      {error && <p>{error}</p>}
      {user ? (
        <div>
          <p>Name: {user.user_metadata.name}</p>
          <p>Email: {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
          <button onClick={handleShareReport}>Share Report</button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Profile;