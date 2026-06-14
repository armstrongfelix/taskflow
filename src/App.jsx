import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ToastProvider } from './context/ToastContext';
import useTheme from './hooks/useTheme';
import { lightTheme, darkTheme } from './theme/muiTheme';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Home from './routes/Home';
import Categories from './routes/Categories';
import Stats from './routes/Stats';
import Toast from './components/ui/Toast';

function AppShell() {
  const themeMode = useTheme();
  const theme = themeMode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="flex min-h-dvh max-h-dvh bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto overflow-x-hidden pb-16 xs:pb-16 sm:pb-16 md:pb-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
        </div>
      </div>
      <Toast />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </BrowserRouter>
  );
}
