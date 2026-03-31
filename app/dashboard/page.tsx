import { BugReportForm } from "@/components/form/bug-form";
import { ModeToggle } from "@/components/mode-toggle";
import { ProductList } from "@/lip/features/products/product-listing";



export default function DashboardPage() {
  return (
    <div>
      <ModeToggle/>
      <div className="text-5xl">
          <section>
            <p>Bug Form</p>
            <BugReportForm/>
          </section>
      </div>
      
    </div>
  )
}
