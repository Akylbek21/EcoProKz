export type UserRole = 'Администратор' | 'Эколог' | 'Методолог' | 'Лаборатория' | 'Клиент'
export type ProjectStatus = 'Черновик' | 'В работе' | 'На проверке' | 'Есть ошибки' | 'Готов' | 'Архив'
export type DocumentStatus = 'Черновик' | 'Сформирован' | 'Отправлен на подпись' | 'Подписан' | 'Отклонен'
export type CompanyStatus = 'Активна' | 'Приостановлена' | 'На проверке'
export type ObjectCategory = 'Промышленный' | 'Складской' | 'Производственный'
export type ObjectStatus = 'Активен' | 'Проверяется' | 'Приостановлен'
export type ObjectModuleStatus = 'есть' | 'нет'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: 'active' | 'inactive'
  lastLogin: string
  avatar?: string
}

export interface Company {
  id: string
  name: string
  bin: string
  region: string
  contactPerson: string
  phone: string
  email: string
  objectsCount: number
  status: CompanyStatus
  registrationAddress: string
  actualAddress: string
  director: string
  oked: string
  activity: string
  bankDetails: string
}

export interface EcoObject {
  id: string
  name: string
  companyId: string
  address: string
  region: string
  category: ObjectCategory
  activity: string
  hasNDV: boolean
  hasSZZ: boolean
  hasPEK: boolean
  status: ObjectStatus
  coordinates: string
  workMode: string
  workingDaysPerYear: number
  shifts: number
  permit: boolean
}

export interface Project {
  id: string
  number: string
  companyId: string
  objectId: string
  type: string
  responsible: string
  readiness: number
  status: ProjectStatus
  createdAt: string
  deadline: string
}

export interface EmissionSource {
  id: string
  name: string
  type: 'Организованный' | 'Неорганизованный'
  stackHeight: string
  diameter: string
  temperature: string
  exitVelocity: string
  flowRate: string
  coordinates: string
  hoursPerYear: number
}

export interface Pollutant {
  id: string
  code: string
  name: string
  hazardClass: string
  pdk: string
  unit: string
  sourceId: string
  selected: boolean
}

export interface EmissionCalculation {
  id: string
  sourceName: string
  pollutantName: string
  formula: string
  gramsPerSecond: string
  tonsPerYear: string
  normative: string
  status: 'OK' | 'Warning' | 'Error'
}

export interface DocumentItem {
  id: string
  title: string
  type: string
  projectId: string
  version: string
  status: DocumentStatus
  createdAt: string
  author: string
}

export interface ValidationIssue {
  id: string
  type: 'error' | 'warning'
  message: string
  projectId: string
}

export interface WasteItem {
  id: string
  name: string
  code: string
  hazardClass: string
  source: string
  quantity: string
  storage: string
  transferWay: string
  counterparty: string
}

export interface MonitoringPoint {
  id: string
  parameter: string
  point: string
  frequency: string
  laboratory: string
  nextDue: string
  status: 'Active' | 'Pending' | 'Delayed'
}

export interface AuditLog {
  id: string
  user: string
  action: string
  date: string
}
