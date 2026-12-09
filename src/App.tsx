
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { ChristmasHolidayPage } from './pages/ChristmasHolidayPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <SiteSettingsProvider>
      <BrowserRouter>
        <Routes>
          {/* Keep Sarah's admin dashboard accessible */}
          <Route path="/admin" element={<AdminPage />} />

          {/* All public visitors see the holiday announcement */}
          <Route path="/" element={<ChristmasHolidayPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SiteSettingsProvider>
  );
}
