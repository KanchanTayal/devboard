
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <div>
      <h1>Welcome to DevBoard</h1>
      <p>Frontend is running successfully!</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);



