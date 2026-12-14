import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import type { AppScreen, AppTab, LanguageId } from '../types';
import HomeScreen from '../screens/HomeScreen';
import LanguageSelectScreen from '../screens/LanguageSelectScreen';
import LoginScreen from '../screens/LoginScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import ProviderIntroScreen from '../screens/ProviderIntroScreen';

function AppNavigator(): React.JSX.Element {
  const [screen, setScreen] = useState<AppScreen>('onboarding');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId>('nouchi');
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('onboarding');

  const openLogin = (): void => {
    setPreviousScreen(screen);
    setScreen('login');
  };
  const enterHome = (): void => { setActiveTab('home'); setScreen('home'); };
  let content: React.JSX.Element;

  switch (screen) {
    case 'onboarding': content = <OnboardingScreen onLogin={openLogin} onStart={() => setScreen('language')} />; break;
    case 'language': content = <LanguageSelectScreen selected={selectedLanguage} onSelect={setSelectedLanguage} onContinue={() => setScreen('provider')} onBack={() => setScreen('onboarding')} />; break;
    case 'provider': content = <ProviderIntroScreen onBack={() => setScreen('language')} onContinue={enterHome} onLogin={openLogin} />; break;
    case 'login': content = <LoginScreen onBack={() => setScreen(previousScreen)} onSuccess={enterHome} />; break;
    case 'home': content = <HomeScreen activeTab={activeTab} selectedLanguage={selectedLanguage} onSelectLanguage={setSelectedLanguage} onSelectTab={setActiveTab} />; break;
    default: { const unreachable: never = screen; return unreachable; }
  }
  return <View style={styles.container}>{content}</View>;
}

const styles = StyleSheet.create({ container: { backgroundColor: colors.background, flex: 1 } });
export default AppNavigator;
