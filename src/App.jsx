import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home/Home";
import ContactUsPage from "./pages/ContactUsPage/ContactUsPage";
import AboutPage from "./pages/About/AboutPage";
import TreatmentsPage from "./pages/TreatmentsPage/TreatmentsPage";
import PatientSafetyPage from "./pages/PatientSafetyPage/PatientSafetyPage";
import BlogPage from "./pages/BlogPage/BlogPage";
import ReviewsPage from "./pages/ReviewsPage/ReviewsPage";
import GalleryPage from "./pages/GalleryPage/GalleryPage";
import PageNotFound from "./pages/ErrorPages/PageNotFound";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<ContactUsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="treatments" element={<TreatmentsPage />} />
        <Route path="patient-safety" element={<PatientSafetyPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="reviews" element={<ReviewsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
