import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import PersonSearchPage from '../pages/PersonSearchPage';
import PersonCreateOrUpdatePage from '../pages/PersonCreateOrUpdatePage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/persons/search" element={<PersonSearchPage />} />
        <Route path="/persons/create" element={<PersonCreateOrUpdatePage />} />
        <Route path="*" element={<Navigate to="/persons/search" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
