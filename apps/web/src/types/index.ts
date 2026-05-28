export type AgentStatus = "idle" | "running" | "completed" | "error"

export type AgentCategory =
  | "research"
  | "content"
  | "sales"
  | "finance"
  | "operations"
  | "whatsapp"

export interface Agent {
  id: string
  name: string
  description: string
  category: AgentCategory
  status: AgentStatus
  lastRun?: string
  nextRun?: string
  icon: string
}

export interface BusinessProfile {
  id: string
  userId: string
  name: string
  industry: string
  description: string
  targetMarket: string
  monthlyRevenue?: number
  teamSize: number
  dotlyConnected: boolean
  whatsappConnected: boolean
  createdAt: string
}

export interface WeeklyStrategy {
  id: string
  weekOf: string
  summary: string
  contentPlan: ContentItem[]
  keyInsights: string[]
  priorities: string[]
  generatedAt: string
}

export interface ContentItem {
  id: string
  platform: "linkedin" | "instagram" | "tiktok" | "twitter"
  type: "video" | "image" | "carousel" | "text"
  topic: string
  status: "draft" | "scheduled" | "published"
  scheduledFor?: string
}

export interface MeetingNote {
  id: string
  title: string
  date: string
  duration: number
  summary: string
  actionItems: ActionItem[]
  participants: string[]
}

export interface ActionItem {
  id: string
  task: string
  assignee: string
  dueDate: string
  scheduled: boolean
}

export interface DotlyMetrics {
  monthlyRevenue: number
  pendingInvoices: number
  activeClients: number
  leadsThisMonth: number
  cashFlow: number
  topProducts: { name: string; sales: number }[]
}
