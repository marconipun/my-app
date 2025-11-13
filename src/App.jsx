import Header from './components/Header';
import Sidebar from './components/Sidebar';
import RegistrationForm from './components/RegistrationForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header img={{ src: "/vite.svg", alt: "App Logo" }} />
      <div style={{ display: 'flex', minHeight: '500px' }}>
        <Sidebar />
        <RegistrationForm />
      </div>
    </div>
  );
}

export default App;