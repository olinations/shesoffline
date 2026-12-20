import { Route, Routes } from 'react-router';
import { SiteLayout } from './components/layout/SiteLayout';
import { routes } from './config/routes';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExclusivePage } from './pages/ExclusivePage';
import { GiftsPage } from './pages/GiftsPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage, TermsPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { WishlistPage } from './pages/WishlistPage';

const pages = [
  { route: routes.exclusive, element: <ExclusivePage /> },
  { route: routes.wishlist, element: <WishlistPage /> },
  { route: routes.gifts, element: <GiftsPage /> },
  { route: routes.about, element: <AboutPage /> },
  { route: routes.privacy, element: <PrivacyPage /> },
  { route: routes.terms, element: <TermsPage /> },
  { route: routes.contact, element: <ContactPage /> },
];

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        {pages
          .filter(({ route }) => route.enabled)
          .map(({ route, element }) => (
            <Route key={route.key} path={route.path} element={element} />
          ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
