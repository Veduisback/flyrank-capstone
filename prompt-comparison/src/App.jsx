import SettingsForm from './components/SettingsForm';
import './App.css';

function App() {
  const handleSave = (settings) => {
    console.log('Saved settings:', settings);
  };

  return (
    <main className="app">
      <SettingsForm onSave={handleSave} />
    </main>
  );
}

export default App;
