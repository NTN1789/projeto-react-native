import React, { useEffect } from "react";
import { AuthProvider } from "./src/auth/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";
import { initDb } from "./src/db/db";

export default function App() {
  useEffect(() => {
    initDb();
  }, []);

  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}