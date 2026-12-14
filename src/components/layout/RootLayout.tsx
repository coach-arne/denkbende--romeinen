import { Outlet, useMatch } from 'react-router-dom';
import { Footer } from './Footer';
import { TopBar } from './TopBar';

export const RootLayout = () => {
  const isHome = useMatch('/') !== null;
  return (
    <>
      <TopBar />
      <main>
        <Outlet />
      </main>
      {isHome && <Footer />}
    </>
  );
};
