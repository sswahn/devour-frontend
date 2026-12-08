import { useContext } from 'react'
import { SidecarContext } from '../components/Providers/SidecarProvider'

function useSidecar() {
  const { data, createSidecarData, updateSidecarData, deleteSidecarData } = useContext(SidecarContext)
  
  return { data, createSidecarData, updateSidecarData, deleteSidecarData }
}

export default useSidecar
