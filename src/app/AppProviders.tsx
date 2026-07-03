import { ConfigProvider } from 'antd';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './AppRouter';

export const AppProviders = () => (
  <ConfigProvider
    theme={{
      token: {
        colorPrimary: '#4f8cff',
        borderRadius: 14,
      },
    }}
  >
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </ConfigProvider>
);
