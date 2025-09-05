import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://uwlnqwjkbtqoeenihdlw.supabase.co', 'YOUR_SUPABASE_ANON_KEY');

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else {
      // Fetch user data
      const { data, error: fetchError } = await supabase.auth.getUser();
      if (fetchError) console.error(fetchError);
      else console.log(data); // Replace with user dashboard logic
    }
  };

  return (
    <div className="user-login-container">
      <h1>User Login</h1>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignIn}>Login</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default UserLogin;