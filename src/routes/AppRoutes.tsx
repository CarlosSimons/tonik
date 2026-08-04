import { BrowserRouter, Routes, Route } from "react-router-dom";

import { SplashPage } from "../pages/splash";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
      </Routes>
    </BrowserRouter>
  );
}