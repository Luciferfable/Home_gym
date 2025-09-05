import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://uwlnqwjkbtqoeenihdlw.supabase.co', 'YOUR_SUPABASE_ANON_KEY');

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else {
      // Fetch user data and progress
      const { data, error: fetchError } = await supabase.from('auth.users').select('*');
      if (fetchError) console.error(fetchError);
      else console.log(data); // Replace with admin dashboard logic
    }
  };

  return (
    <div className="admin-login-container">
      <h1>Administrator Login</h1>
      <input type="email" placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleAdminLogin}>Login</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default AdminLogin;