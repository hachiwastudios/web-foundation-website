import { ThemeProvider } from './context/ThemeContext';
import Router from './router';
import './styles/custom.css';

function App() {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}

export default App;
