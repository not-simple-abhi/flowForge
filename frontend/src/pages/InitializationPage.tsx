import { CircleCheck } from 'lucide-react' // reaxct icons
import { Card } from '@/components/ui/card' // locally stored icons
 
export default function InitializationPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 py-12">
      <Card className="w-full max-w-sm gap-3 px-6">
        <CircleCheck aria-hidden="true" className="size-5" />
        <h1 className="text-2xl font-semibold">FlowForge</h1>
        <p className="text-sm text-muted-foreground">Welcome to FlowForge — Automate Anything..</p>
      </Card>
    </main>
  )
}
// cirlcecheck : tell which to ignore, readers should ignore the decorative items
