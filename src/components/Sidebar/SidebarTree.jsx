import { useState } from 'react'

// One node of the sports tree: sport (with icon) > competition > event. Branches toggle with +/-.
function TreeNode({ node, level, path, expanded, onToggle }) {
  const id = `${path}/${node.id}`
  const hasChildren = Boolean(node.children?.length)
  const isOpen = expanded.has(id)

  return (
    <li className="list-none pl-5 my-1 text-text cursor-pointer">
      <div
        className={`relative flex items-center h-[35px] ${level === 1 ? 'rounded-l-[50px] hover:bg-linear-to-r/srgb hover:from-success hover:to-fade' : ''}`}
        onClick={() => hasChildren && onToggle(id)}
      >
        {node.icon && <img className="block w-8 h-8 mr-[5px]" alt="homeicon" src={node.icon} />}
        {hasChildren && (
          <span className="absolute right-0">
            <i className={`fa ${isOpen ? 'fa-minus-square' : 'fa-plus-square'}`} aria-hidden="true"></i>
          </span>
        )}
        <span className="block w-35 max-w-35">{node.label}</span>
      </div>
      {hasChildren && isOpen && (
        <ul className="pl-2.5 mb-0 border-0 border-l-2 border-solid border-secondary-dark">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} level={level + 1} path={id} expanded={expanded} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </li>
  )
}

// Expandable tree shown under the sidebar "Sports" and "Casino" links (mock data).
function SidebarTree({ items, label }) {
  const [expanded, setExpanded] = useState(() => new Set())

  const toggle = (id) =>
    setExpanded((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <div className="px-[5px] py-0.5 text-[12px] font-medium rounded-[5px]">
      <ul className="pl-0 mb-0" aria-label={label}>
        {items.map((node) => (
          <TreeNode key={node.id} node={node} level={1} path="" expanded={expanded} onToggle={toggle} />
        ))}
      </ul>
    </div>
  )
}

export default SidebarTree
