import { PageHeader } from "@/components/page-header"
import { DemoGrid } from "@/components/demo-grid"

export default function Page() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 flex justify-center items-center">
        <div className="max-w-4xl w-full px-5 py-4 sm:px-8">
          <PageHeader />
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20 mt-20 overflow-auto">
        <DemoGrid />
      </main>
      <footer></footer>
    </>
  )
}