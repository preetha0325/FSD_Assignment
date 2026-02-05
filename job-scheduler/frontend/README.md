# Job Scheduler & Automation Dashboard

A full-stack job scheduling and automation system built on the Internet Computer platform, featuring a modern React frontend and Motoko backend.

## 🚀 Tech Stack

### Frontend
- **React 19** with TypeScript
- **Tailwind CSS** for styling with custom OKLCH color system
- **shadcn/ui** component library (Radix UI primitives)
- **TanStack React Query** for server state management
- **Lucide React** for icons

### Backend
- **Motoko** actor-based canister on Internet Computer
- **HTTP Outcalls** for webhook integration
- Persistent stable storage for job data

## 📋 Features

- ✅ Create jobs with task name, JSON payload, and priority (Low/Medium/High)
- ✅ Dashboard with filterable job list (by status and priority)
- ✅ Run jobs with simulated 3-second processing delay
- ✅ Job detail view with formatted JSON payload
- ✅ Automatic status transitions: pending → running → completed
- ✅ Webhook notifications on job completion
- ✅ Real-time UI updates with polling
- ✅ Responsive design for mobile and desktop

## 🗄️ Data Model

### Job Schema

| Field | Type | Description |
|-------|------|-------------|
| `id` | Nat | Unique job identifier (auto-increment) |
| `taskName` | Text | Human-readable task name |
| `payload` | Text | JSON string containing job configuration |
| `priority` | JobPriority | Low, Medium, or High |
| `status` | JobStatus | pending, running, completed, or deleted |
| `createdAt` | Int | Timestamp (nanoseconds) when job was created |
| `updatedAt` | Int | Timestamp (nanoseconds) of last status change |
| `completedAt` | ?Int | Optional timestamp when job completed |

### Status Transitions

