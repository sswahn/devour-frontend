import { useState, createContext, useEffect } from 'react'
import * as config from '../../config'
import storage from '../../utilities/storage'

// might need to come up with better names for this data

const EditorContext = createContext(null)

function EditorProvider({ children }) {
  const [edits, setEdits] = useState([])
  const [isHydrated, setIsHydrated] = useState(false)

  const createEdit = data => {
    setEdits(prev => [ ...prev, data ])
  }
  
  const updateEdit = (id, data) => {
    setEdits(prev => prev.map(edit =>
      edit.id === id ? { ...edit, ...data } : edit
    ))
  }
  
  const deleteEdit = id => {
    setEdits(prev => prev.filter(edit =>
      edit.id !== id 
    ))
  }

  useEffect(() => {
    const stored = storage.local.get(config.storage.edits)
    if (stored !== null) {
      setEdits(stored)
      setIsHydrated(true)
    }
  }, [])
  
  useEffect(() => {
    if (!isHydrated) {
      return
    }
    storage.local.set(config.storage.edits, edits)
  }, [edits, isHydrated])
  
  return (
    <EditorContext.Provider value={{ edits, createEdit, updateEdit, deleteEdit }}>
      {children}
    </EditorContext.Provider>
  )
}

export { EditorContext, EditorProvider }
