import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesIndexPage } from './pages/ExperiencesIndexPage';
import { HomePage } from './pages/HomePage';
import { CancellationPolicyPage, FaqPage, TermsPage } from './pages/InfoPages';
import { CityToursPage } from './pages/experiences/CityToursPage';
import { ClubMuseumsPage } from './pages/experiences/ClubMuseumsPage';
import { MeetSupportersPage } from './pages/experiences/MeetSupportersPage';
import { StadiumTrainingPage } from './pages/experiences/StadiumTrainingPage';
import { VipMatchdayPage } from './pages/experiences/VipMatchdayPage';

function AppShell() {
  const { route } = useApp();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'experiences':
        return <ExperiencesIndexPage />;
      case 'experience':
        switch (route.slug) {
          case 'club-museums':
            return <ClubMuseumsPage />;
          case 'stadium-training-visits':
            return <StadiumTrainingPage />;
          case 'meet-the-supporters':
            return <MeetSupportersPage />;
          case 'city-tours':
            return <CityToursPage />;
          case 'vip-matchday':
            return <VipMatchdayPage />;
        }
        break;
      case 'book':
        return <BookingPage initialSlug={route.slug} />;
      case 'account':
        return <AccountPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FaqPage />;
      case 'cancellation':
        return <CancellationPolicyPage />;
      case 'terms':
        return <TermsPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E7] text-[#242421]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
