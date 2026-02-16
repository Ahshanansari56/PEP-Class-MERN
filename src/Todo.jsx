import React, { useState, useEffect } from 'react'

function TodoItem({ item, onToggle, onRemove }){
  return (
    <li className={"todo-item " + (item.done ? 'done' : '')}>
      <label>
        <input type="checkbox" checked={item.done} onChange={() => onToggle(item.id)} />
        <span>{item.text}</span>
      </label>
      <button className="remove" onClick={() => onRemove(item.id)}>✕</button>
    </li>
  )
}

export default function Todo(){
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('todo-items')
      if(raw) setItems(JSON.parse(raw))
    }catch(e){/* ignore */}
  },[])

  useEffect(()=>{
    localStorage.setItem('todo-items', JSON.stringify(items))
  },[items])

  function add(){
    if(!text.trim()) return
    const newItem = { id: Date.now(), text: text.trim(), done: false }
    setItems(prev => [newItem, ...prev])
    setText('')
  }

  function onToggle(id){
    setItems(prev => prev.map(it => it.id === id ? {...it, done: !it.done} : it))
  }

  function onRemove(id){
    setItems(prev => prev.filter(it => it.id !== id))
  }

  return (
    <div className="todo-root">
      <div className="todo-input">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Add a todo and press Enter"
        />
        <button onClick={add}>Add</button>
      </div>

      <ul className="todo-list">
        {items.length === 0 && <li className="empty">No todos yet</li>}
        {items.map(item => (
          <TodoItem key={item.id} item={item} onToggle={onToggle} onRemove={onRemove} />
        ))}
      </ul>
    </div>
  )
}