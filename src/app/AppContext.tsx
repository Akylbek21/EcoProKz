import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type {
  AuditLog,
  Company,
  DocumentItem,
  EcoObject,
  EmissionCalculation,
  EmissionSource,
  MonitoringPoint,
  Pollutant,
  Project,
  User,
  ValidationIssue,
  WasteItem,
} from '../types'
import {
  users as initialUsers,
  companies as initialCompanies,
  objects as initialObjects,
  projects as initialProjects,
  emissionSources as initialEmissionSources,
  pollutants as initialPollutants,
  calculations as initialCalculations,
  documents as initialDocuments,
  validationIssues as initialValidationIssues,
  wasteItems as initialWasteItems,
  monitoringPoints as initialMonitoringPoints,
  auditLogs as initialAuditLogs,
} from '../data/mockData'

interface AppContextValue {
  user: User | null
  users: User[]
  companies: Company[]
  objects: EcoObject[]
  projects: Project[]
  emissionSources: EmissionSource[]
  pollutants: Pollutant[]
  calculations: EmissionCalculation[]
  documents: DocumentItem[]
  validationIssues: ValidationIssue[]
  wasteItems: WasteItem[]
  monitoringPoints: MonitoringPoint[]
  auditLogs: AuditLog[]
  toast: string
  login: (user: User) => void
  logout: () => void
  addCompany: (company: Company) => void
  addObject: (ecoObject: EcoObject) => void
  addDocument: (document: DocumentItem) => void
  showToast: (message: string) => void
}

const AppContext = createContext<AppContextValue>({} as AppContextValue)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [users] = useState<User[]>(initialUsers)
  const [companies, setCompanies] = useState<Company[]>(initialCompanies)
  const [objects, setObjects] = useState<EcoObject[]>(initialObjects)
  const [projects] = useState<Project[]>(initialProjects)
  const [emissionSources] = useState<EmissionSource[]>(initialEmissionSources)
  const [pollutants] = useState<Pollutant[]>(initialPollutants)
  const [calculations] = useState<EmissionCalculation[]>(initialCalculations)
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments)
  const [validationIssues] = useState<ValidationIssue[]>(initialValidationIssues)
  const [wasteItems] = useState<WasteItem[]>(initialWasteItems)
  const [monitoringPoints] = useState<MonitoringPoint[]>(initialMonitoringPoints)
  const [auditLogs] = useState<AuditLog[]>(initialAuditLogs)
  const [toast, setToast] = useState('')

  const login = (newUser: User) => {
    setUser(newUser)
    showToast(`Добро пожаловать, ${newUser.name}`)
  }

  const logout = () => {
    setUser(null)
  }

  const addCompany = (company: Company) => {
    setCompanies((current) => [company, ...current])
    showToast('Компания добавлена в демо-режиме')
  }

  const addObject = (ecoObject: EcoObject) => {
    setObjects((current) => [ecoObject, ...current])
    showToast('Объект добавлен в демо-режиме')
  }

  const addDocument = (document: DocumentItem) => {
    setDocuments((current) => [document, ...current])
    showToast('Документ добавлен в демо-режиме')
  }

  const showToast = (message: string) => {
    setToast(message)
    window.clearTimeout((window as any).__ecocalc_toast_timer)
    ;(window as any).__ecocalc_toast_timer = window.setTimeout(() => {
      setToast('')
    }, 2600)
  }

  const value = useMemo(
    () => ({
      user,
      companies,
      objects,
      projects,
      users,
      emissionSources,
      pollutants,
      calculations,
      documents,
      validationIssues,
      wasteItems,
      monitoringPoints,
      auditLogs,
      toast,
      login,
      logout,
      addCompany,
      addObject,
      addDocument,
      showToast,
    }),
    [
      user,
      companies,
      objects,
      projects,
      emissionSources,
      pollutants,
      calculations,
      documents,
      validationIssues,
      wasteItems,
      monitoringPoints,
      auditLogs,
      toast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  return useContext(AppContext)
}
