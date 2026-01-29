import AppRoutes from "./routes/AppRoutes";
import AuthProvider from "./context/AuthContext";
import FinanceProvider from "./context/FinanceContext";

function App() {
  return (
    <AuthProvider>
      <FinanceProvider>
        <AppRoutes />
      </FinanceProvider>
    </AuthProvider>
  );
}

export default App;
