import { useEffect, useRef, useState } from 'react'
import {
  ReactFlow,
  Background,
  Handle,
  Position,
  useNodesState,
  type Node,
  type NodeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Bell, Check, Database, GitFork, Mail, Play, RotateCcw, Sparkles, Workflow } from 'lucide-react'

const steps = {
  mail: { name: 'New email', icon: Mail },
  ai: { name: 'AI classifier', icon: Sparkles },
  check: { name: 'Priority check', icon: GitFork },
  alert: { name: 'Send notification', icon: Bell },
  save: { name: 'Save to database', icon: Database },
}
type Step = keyof typeof steps
type DemoNode = Node<{ step: Step; status?: string }, 'task'>

function Task({ data: { step, status } }: NodeProps<DemoNode>) {
  const { name, icon: Icon } = steps[step]
  return (
    <div className={['task', step, status].join(' ')}>
      {step !== 'mail' && (
        <Handle type="target" position={step === 'ai' ? Position.Left : Position.Top} />
      )}
      <Icon />
      {name}
      {status === 'done' && <Check className="tick" />}
      {step === 'mail' && <Handle type="source" position={Position.Right} />}
      {(step === 'ai' || step === 'check') && <Handle type="source" position={Position.Bottom} />}
    </div>
  )
}
const nodeTypes = { task: Task }
function task(step: Step, x: number, y: number): DemoNode {
  return { id: step, type: 'task', position: { x, y }, data: { step }, ariaLabel: steps[step].name }
}
const initial = [
  task('mail', 12, 4),
  task('ai', 312, 4),
  task('check', 162, 132),
  task('alert', 12, 272),
  task('save', 312, 272),
]
const links: [Step, Step, string?][] = [
  ['mail', 'ai'],
  ['ai', 'check'],
  ['check', 'alert', 'High'],
  ['check', 'save', 'Normal'],
]
const samples = {
  alert: 'Urgent — checkout is down',
  save: 'Weekly team newsletter',
}

export default function WorkflowDemo() {
  // Keep the same graph coordinates while the available canvas size changes.
  const canvas = useRef<HTMLDivElement>(null)
  const [viewport, setViewport] = useState({ x: 0, y: 0, zoom: 1 })
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const zoom = Math.min(width / 560, height / 390)
      setViewport({ x: width / 2 - 255 * zoom, y: height / 2 - 164 * zoom, zoom })
    })
    observer.observe(canvas.current!)
    return () => observer.disconnect()
  }, [])
  const [nodes, setNodes, onNodesChange] = useNodesState(initial)
  const [outcome, setOutcome] = useState<keyof typeof samples>('alert')
  const [index, setIndex] = useState(-1)
  const path: Step[] = ['mail', 'ai', 'check', outcome]
  const running = index >= 0 && index < path.length
  const finished = index === path.length

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setIndex(index + 1), 750)
    return () => window.clearTimeout(timer)
  }, [index, running])

  function status(step: Step) {
    const order = path.indexOf(step)
    if (order < 0) return finished ? 'skipped' : ''
    if (order < index) return 'done'
    return order === index ? 'active' : ''
  }
  const result =
    outcome === 'alert'
      ? 'High priority · Notification simulated'
      : 'Normal priority · Database save simulated'
  const message = finished ? result : running ? steps[path[index]].name + '…' : 'Drag nodes to rearrange'
  const edges = links.map(([source, target, label]) => ({
    id: target,
    source,
    target,
    label,
    animated: status(target) === 'active',
    style: { stroke: status(target) === 'done' ? '#66dbac' : '#909dea', strokeWidth: 2 },
    labelStyle: { fill: '#c8ceff', fontSize: 14 },
    labelBgStyle: { fill: '#151724' },
  }))

  return (
    <section id="demo" aria-label="Interactive email demo" className="demo" tabIndex={-1}>
      <div className="bar">
        <Workflow size={18} /> Inbox triage
        <span className="ml-auto text-xs text-slate-400">Interactive demo</span>
        <button
          aria-label="Reset demo"
          title="Reset demo"
          onClick={() => {
            setIndex(-1)
            setNodes(initial)
            setOutcome('alert')
          }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <div className="canvas" ref={canvas}>
        <ReactFlow
          nodes={nodes.map((n) => ({ ...n, data: { ...n.data, status: status(n.data.step) } }))}
          nodeTypes={nodeTypes}
          edges={edges}
          onNodesChange={onNodesChange}
          viewport={viewport}
          minZoom={0.25}
          maxZoom={1.2}
          nodesConnectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          deleteKeyCode={null}
          autoPanOnNodeDrag={false}
          nodeExtent={[
            [0, 0],
            [510, 336],
          ]}
        >
          <Background gap={20} color="#44475d" size={1.15} />
        </ReactFlow>
      </div>
      <div className="demo-controls">
        <select
          aria-label="Sample email"
          disabled={running}
          value={outcome}
          onChange={(e) => {
            setOutcome(e.target.value === 'alert' ? 'alert' : 'save')
            setIndex(-1)
          }}
        >
          <option value="alert">{samples.alert}</option>
          <option value="save">{samples.save}</option>
        </select>
        <button className="btn primary" disabled={running} onClick={() => setIndex(0)}>
          <Play size={14} fill="currentColor" />
          {running ? 'Running…' : finished ? 'Run again' : 'Run demo'}
        </button>
      </div>
      <p role="status" className="px-5 pb-4 text-xs text-slate-400">
        {message}
      </p>
    </section>
  )
}
