import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { LegalPage } from '@/pages/LegalPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:pageId" element={<LegalPage />} />
    </Routes>
  );
}

export default App;
