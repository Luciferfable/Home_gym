import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://uwlnqwjkbtqoeenihdlw.supabase.co', 'YOUR_SUPABASE_ANON_KEY');

const Dashboard = () => {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const fetchWorkouts = async () => {
      const { data, error } = await supabase.from('app_6b03b6966d_workouts').select('*');
      if (error) console.error(error);
      else setWorkouts(data);
    };

    fetchWorkouts();

    const subscription = supabase
      .from('app_6b03b6966d_workouts')
      .on('INSERT', (payload) => {
        setWorkouts((prevWorkouts) => [...prevWorkouts, payload.new]);
      })
      .subscribe();

    return () => {
      supabase.removeSubscription(subscription);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Fitness Freak Dashboard</h1>
      <ul>
        {workouts.map((workout) => (
          <li key={workout.id}>{workout.workout_name} - {workout.duration} mins</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;