import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { HotelCatalog } from "@/components/dashboard/hotel-catalog"
import { DataQuality } from "@/components/dashboard/data-quality"
import { ImportData } from "@/components/dashboard/import-data"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <DashboardStats />
            <HotelCatalog />
          </div>
          <div className="space-y-6">
            <DataQuality />
            <ImportData />
          </div>
        </div>
      </main>
    </div>
  )
}
