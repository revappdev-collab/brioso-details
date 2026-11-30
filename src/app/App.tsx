import { useCallback } from "react";
import { BottomTabBar, ToastHost } from "@/components/native";
import { NavigationProvider, useNav, type ScreenId } from "@/lib/navigation";
import { useApp } from "@/lib/store";
import { SplashScreen } from "@/screens/SplashScreen";
import { OnboardingScreen } from "@/screens/OnboardingScreen";
import {
  AuthChoiceScreen,
  ForgotPasswordScreen,
  LoginScreen,
  OtpScreen,
  RegisterScreen,
} from "@/screens/AuthScreens";
import { HomeScreen } from "@/screens/HomeScreen";
import { ServicesScreen } from "@/screens/ServicesScreen";
import { ServiceDetailScreen } from "@/screens/ServiceDetailScreen";
import { BookingFlowScreen, BookingSuccessScreen } from "@/screens/BookingFlowScreen";
import {
  BookingDetailScreen,
  BookingsScreen,
  ReviewScreen,
} from "@/screens/BookingsScreens";
import {
  AppearanceScreen,
  MyAircraftScreen,
  NotificationSettingsScreen,
  PaymentMethodsScreen,
  PersonalInfoScreen,
  ProfileScreen,
  SavedLocationsScreen,
} from "@/screens/ProfileScreens";
import {
  AboutScreen,
  ContactScreen,
  FaqsScreen,
  NotificationsScreen,
  PrivacyScreen,
  QuoteScreen,
  SearchScreen,
  TermsScreen,
  WhyUsScreen,
} from "@/screens/ContentScreens";

function renderScreen(id: ScreenId, showTabBar: boolean) {
  switch (id) {
    case "splash":
      return null;
    case "onboarding":
      return null;
    case "auth":
      return <AuthChoiceScreen />;
    case "login":
      return <LoginScreen />;
    case "register":
      return <RegisterScreen />;
    case "forgot":
      return <ForgotPasswordScreen />;
    case "otp":
      return <OtpScreen />;
    case "home":
      return <HomeScreen tabBar={showTabBar} />;
    case "services":
      return <ServicesScreen tabBar={showTabBar} />;
    case "bookings":
      return <BookingsScreen tabBar={showTabBar} />;
    case "profile":
      return <ProfileScreen tabBar={showTabBar} />;
    case "service-detail":
      return <ServiceDetailScreen />;
    case "booking-flow":
      return <BookingFlowScreen />;
    case "booking-success":
      return <BookingSuccessScreen />;
    case "booking-detail":
      return <BookingDetailScreen />;
    case "review":
      return <ReviewScreen />;
    case "about":
      return <AboutScreen />;
    case "why-us":
      return <WhyUsScreen />;
    case "contact":
      return <ContactScreen />;
    case "notifications":
      return <NotificationsScreen />;
    case "faqs":
      return <FaqsScreen />;
    case "terms":
      return <TermsScreen />;
    case "privacy":
      return <PrivacyScreen />;
    case "search":
      return <SearchScreen />;
    case "personal-info":
      return <PersonalInfoScreen />;
    case "my-aircraft":
      return <MyAircraftScreen />;
    case "saved-locations":
      return <SavedLocationsScreen />;
    case "payment-methods":
      return <PaymentMethodsScreen />;
    case "notification-settings":
      return <NotificationSettingsScreen />;
    case "appearance":
      return <AppearanceScreen />;
    case "quote":
      return <QuoteScreen />;
    default:
      return <HomeScreen tabBar={showTabBar} />;
  }
}

function AppNavigator() {
  const { splashDone, setSplashDone, markOnboarded, toasts, dismissToast } = useApp();
  const { phase, setPhase, tab, setTab, stack, showTabBar, current } = useNav();

  const finishSplash = useCallback(() => {
    setSplashDone();
    // Always show onboarding after splash
    setPhase("onboarding");
  }, [setSplashDone, setPhase]);

  const finishOnboarding = useCallback(() => {
    markOnboarded();
    // Always continue to Login after onboarding
    setPhase("auth");
  }, [markOnboarded, setPhase]);

  if (!splashDone || phase === "splash") {
    return <SplashScreen onDone={finishSplash} />;
  }

  if (phase === "onboarding") {
    return <OnboardingScreen onComplete={finishOnboarding} />;
  }

  if (phase === "auth") {
    const authId = (current?.id &&
    ["login", "register", "forgot", "otp", "auth", "terms", "privacy"].includes(current.id)
      ? current.id
      : "login") as ScreenId;
    const pushed = stack.length > 0;
    return (
      <div className="relative flex h-full min-h-0 flex-1 flex-col bg-navy">
        <div className={pushed ? "anim-slide-in flex h-full min-h-0 flex-1 flex-col" : "flex h-full min-h-0 flex-1 flex-col"}>
          {authId === "auth" ? <AuthChoiceScreen /> : renderScreen(authId, false)}
        </div>
        <ToastHost toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  // App phase
  const screenId: ScreenId =
    stack.length > 0
      ? stack[stack.length - 1].id
      : tab === "book"
        ? "booking-flow"
        : tab === "services"
          ? "services"
          : tab === "bookings"
            ? "bookings"
            : tab === "profile"
              ? "profile"
              : "home";

  const pushed = stack.length > 0;

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col">
      <div
        key={`${screenId}-${stack.length}-${tab}`}
        className={
          pushed
            ? "anim-slide-in flex h-full min-h-0 flex-1 flex-col"
            : "flex h-full min-h-0 flex-1 flex-col"
        }
      >
        {renderScreen(screenId, showTabBar)}
      </div>
      {showTabBar && <BottomTabBar active={tab} onChange={setTab} />}
      <ToastHost toasts={toasts} onDismiss={dismissToast} aboveTab={showTabBar} />
    </div>
  );
}

export function App() {
  return (
    <NavigationProvider>
      <div className="flex h-full min-h-0 flex-1 flex-col">
        <AppNavigator />
      </div>
    </NavigationProvider>
  );
}
