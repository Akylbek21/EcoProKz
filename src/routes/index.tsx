import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import CompaniesPage from '../pages/CompaniesPage'
import CompanyDetailsPage from '../pages/CompanyDetailsPage'
import ObjectsPage from '../pages/ObjectsPage'
import ObjectDetailsPage from '../pages/ObjectDetailsPage'
import ProjectsPage from '../pages/ProjectsPage'
import NDVPage from '../pages/NDVPage'
import ValidationPage from '../pages/ValidationPage'
import DocumentsPage from '../pages/DocumentsPage'
import SZZPage from '../pages/SZZPage'
import ROOSPage from '../pages/ROOSPage'
import OVOSPage from '../pages/OVOSPage'
import PUOPage from '../pages/PUOPage'
import PEKPage from '../pages/PEKPage'
import NoisePage from '../pages/NoisePage'
import ClimatePage from '../pages/ClimatePage'
import ReferencesPage from '../pages/ReferencesPage'
import AdminPage from '../pages/AdminPage'
import ClientCabinetPage from '../pages/ClientCabinetPage'
import MainLayout from '../layouts/MainLayout'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="companies/:companyId" element={<CompanyDetailsPage />} />
        <Route path="objects" element={<ObjectsPage />} />
        <Route path="objects/:objectId" element={<ObjectDetailsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="ndv" element={<NDVPage />} />
        <Route path="validation" element={<ValidationPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="szz" element={<SZZPage />} />
        <Route path="roos" element={<ROOSPage />} />
        <Route path="ovos" element={<OVOSPage />} />
        <Route path="puo" element={<PUOPage />} />
        <Route path="pek" element={<PEKPage />} />
        <Route path="noise" element={<NoisePage />} />
        <Route path="climate" element={<ClimatePage />} />
        <Route path="references" element={<ReferencesPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="client" element={<ClientCabinetPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/login" />} />
    </Routes>
  )
}

export default AppRoutes
