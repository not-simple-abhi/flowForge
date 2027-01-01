import { useRef, useState } from 'react'
import { ArrowUpRight, FileText, GitPullRequest, Mail, X } from 'lucide-react'
import { Card } from '@/components/ui/card'

const templates = [
  {
    name: 'AI email organizer',
    icon: Mail,
    text: 'Separate urgent requests from routine updates.',
    steps: ['Read a new email', 'Classify its priority', 'Notify the team or save it for later'],
  },
  {
    name: 'PDF study assistant',
    icon: FileText,
    text: 'Turn lecture notes into a revision sheet.',
    steps: ['Upload a lecture PDF', 'Extract the text', 'Summarize key ideas and generate questions'],
  },
  {
    name: 'GitHub issue classifier',
    icon: GitPullRequest,
    text: 'Sort incoming issues before your next sprint.',
    steps: ['Receive a new issue', 'Analyze the description', 'Suggest a label for the maintainer'],
  },
]

export default function Templates() {
  const [selected, setSelected] = useState(templates[0])
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <section id="templates" className="wrap block-section">
      <small>Example templates</small>
      <h2>Start with a familiar task.</h2>
      <div className="columns">
        {templates.map((item) => (
          <Card key={item.name} className="p-6 gap-4">
            <item.icon className="accent" />
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <button
              className="preview"
              onClick={() => {
                setSelected(item)
                dialog.current?.showModal()
              }}
            >
              Preview template <ArrowUpRight size={16} />
            </button>
          </Card>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="template-title">
        <button
          className="float-right"
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <small>Template preview</small>
        <h3 id="template-title" className="my-5">
          {selected.name}
        </h3>
        <ol>
          {selected.steps.map((step, i) => (
            <li key={step} className="border-t py-4">
              <span className="accent mr-4">0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </dialog>
    </section>
  )
}
