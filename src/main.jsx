import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./App.css";

import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Services from "./Pages/Services";
import Realisation from "./Pages/Realisation";
import Cgv from "./Pages/Cgv";
import AgencePlabennec from "./Pages/AgencePlabennec";
import ServiceDetail from "./Pages/ServiceDetail";
import { SERVICE_PAGES } from "./lib/services";
import NotFound from "./Pages/NotFound";

// Code splitting — chargement à la demande
const BlogList = lazy(() => import("./blog/pages/BlogList"));
const BlogArticle = lazy(() => import("./blog/pages/BlogArticle"));
const AdminRoot = lazy(() => import("./admin/AdminRoot"));
const PrivateRoute = lazy(() => import("./admin/components/PrivateRoute"));
const AdminLogin = lazy(() => import("./admin/pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./admin/pages/AdminDashboard"));
const AdminArticlesList = lazy(() => import("./admin/pages/AdminArticlesList"));
const AdminArticleNew = lazy(() => import("./admin/pages/AdminArticleNew"));
const AdminArticleEdit = lazy(() => import("./admin/pages/AdminArticleEdit"));

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="w-10 h-10 border-4 border-[#4A7326] border-t-transparent rounded-full animate-spin" />
  </div>
);

// Remonte en haut à chaque changement de page (et retrouve la position au retour arrière)
const Root = () => (
  <>
    <Outlet />
    <ScrollRestoration />
  </>
);

const router = createBrowserRouter([{ element: <Root />, children: [
  // Site public
  { path: "/", element: <Home /> },
  { path: "/contact", element: <Contact /> },
  { path: "/services", element: <Services /> },
  ...SERVICE_PAGES.map((s) => ({ path: s.path, element: <ServiceDetail key={s.path} service={s} /> })),
  { path: "/agence-plabennec", element: <AgencePlabennec /> },
  { path: "/realisations", element: <Realisation /> },
  { path: "/mentions-legales", element: <Cgv /> },

  // Blog public
  { path: "/blog", element: <Suspense fallback={<Loader />}><BlogList /></Suspense> },
  { path: "/blog/:slug", element: <Suspense fallback={<Loader />}><BlogArticle /></Suspense> },

  // Admin
  { element: <Suspense fallback={<Loader />}><AdminRoot /></Suspense>, children: [
  { path: "/admin/login", element: <Suspense fallback={<Loader />}><AdminLogin /></Suspense> },
  {
    path: "/admin/dashboard",
    element: <Suspense fallback={<Loader />}><PrivateRoute><AdminDashboard /></PrivateRoute></Suspense>,
  },
  {
    path: "/admin/articles",
    element: <Suspense fallback={<Loader />}><PrivateRoute><AdminArticlesList /></PrivateRoute></Suspense>,
  },
  {
    path: "/admin/articles/new",
    element: <Suspense fallback={<Loader />}><PrivateRoute><AdminArticleNew /></PrivateRoute></Suspense>,
  },
  {
    path: "/admin/articles/edit/:id",
    element: <Suspense fallback={<Loader />}><PrivateRoute><AdminArticleEdit /></PrivateRoute></Suspense>,
  },

  ] },

  // Toute autre URL : vraie page 404 (au lieu du message brut de React Router)
  { path: "*", element: <NotFound /> },
] }]);

// Retire les balises <head> du prérendu : React remet celles de la page courante.
document.querySelectorAll("[data-prerender]").forEach((el) => el.remove());

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </React.StrictMode>
);

// Page prérendue : React reprend le HTML déjà affiché au lieu de tout redessiner.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
