import { Navigate, Route, Routes } from 'react-router-dom';
import { ExplorerPage } from '../pages/ExplorerPage/ExplorerPage';

export const AppRouter = () => (
  <Routes>
    <Route path="/" element={<ExplorerPage />} />
    <Route path="/folder/*" element={<ExplorerPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
