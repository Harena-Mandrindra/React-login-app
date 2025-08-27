import Header from "./components/Header";
import {Authentification} from "./components/Auth";
import { AppProvider, useAppContext } from "./contexts/Context";

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

function AppContent() {
  
  const { AuthOpen } = useAppContext();

  return (
    <div className="w-full flex flex-col min-h-screen bg-gray-900">
      {AuthOpen  && <Authentification/>}
      <header><Header /></header>
      <main className="flex-grow">
      </main>
      <footer></footer>
    </div>
  );
}

export default App;