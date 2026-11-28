import { Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import HomePage from "../pages/HomePage";
import AppLayout from "../layouts/AppLayout";
import AuthenticatedRoute from "./AuthenticatedRoute";
import GuestRoute from "./GuestRoute";
import NotFoundPage from "../pages/NotFoundPage";
import ScrollToTop from "../components/ScrollToTop";
import CatalogPage from "../pages/CatalogPage";
import CourseDetailPage from "../pages/CourseDetailPage";
import InstructorCoursesPage from "../pages/InstructorCoursesPage";
import CourseEditorPage from "../pages/CourseEditorPage";
import LessonPage from "../pages/LessonPage";
import MyCoursesPage from "../pages/MyCoursesPage";

import ProfilePage from "../pages/ProfilePage";
import AnalyticsPage from "../pages/AnalyticsPage";

export default function RouterConfig() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<AuthenticatedRoute />}>
          <Route path="/home" element={<HomePage />} />
        </Route>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route element={<AuthenticatedRoute />}>
            <Route path="/perfil" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/cursos" element={<CatalogPage />} />
          <Route path="/cursos/:id" element={<CourseDetailPage />} />
          <Route element={<AuthenticatedRoute role="estudiante" />}>
            <Route path="/mis-cursos" element={<MyCoursesPage />} />
            <Route path="/lecciones/:id" element={<LessonPage />} />
          </Route>
          <Route element={<AuthenticatedRoute role="instructor" />}>
            <Route
              path="/instructor/cursos/:id/analiticas"
              element={<AnalyticsPage />}
            />
            <Route
              path="/instructor/cursos"
              element={<InstructorCoursesPage />}
            />
            <Route
              path="/instructor/cursos/nuevo"
              element={<CourseEditorPage />}
            />
            <Route
              path="/instructor/cursos/:id/editar"
              element={<CourseEditorPage />}
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
