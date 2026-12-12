import { useContext } from 'react'
import { FootageContext } from '../components/Providers/FootageProvider'

function useFootage() {
  const { footage, createFootage } = useContext(FootageContext)

  return { footage, createFootage }
}

export default useFootage
