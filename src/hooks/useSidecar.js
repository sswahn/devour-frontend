import { useContext } from 'react'
import { SidecarContext } from '../components/Providers/SidecarContext'

function useSidecar() {
  const { captions, createCaption, updateCaption, deleteCaption } = useContext(SidecarContext)
  
  return { captions, createCaption, updateCaption, deleteCaption }
}

export default useSidecar
