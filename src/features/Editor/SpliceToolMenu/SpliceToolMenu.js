import { useState, useEffect, useRef } from 'react'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../../components/Input/Input'
import styles from './SpliceToolMenu.module.css'

function SpliceToolMenu({ videoRef }) {
  const [splice, setSplice] = useState({
    start: '', // might want to get from current location in timeline, which means moving state up a level
    end: '',
    insert: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const spliceToolRef = useRef(null)

  const onChange = ({ target: { id, value }}) => {
    setSplice(prev => ({ ...prev, [id]: value }))
  }

  const onSubmit = async event => {
    event.preventDefault()
    try {
      // spliceVideo(splice)
    } catch (error) {
      errorHandler(errors, setErrors)
    }
  }
  
  // reqires a new ffmpeg function
  // getting a segment of the blob via start/end time
  // and inserting it in at a given location (insertion time)

  // this component will have three inputs:
  // start, end, insert
  
  return (
    <section ref={spliceToolRef} className={styles.spliceToolMenu}>
      <form onSubmit={onSubmit}>
        <Input
          id="start"
          inputMode="decimal"
          type="number" 
          step="any"
          label="Start"
          value={splice.start}
          onChange={onChange}
          error={errors.start}
          required />
        <Input
          id="end"
          inputMode="decimal"
          type="number" 
          step="any"
          label="End"
          value={splice.end}
          onChange={onChange}
          error={errors.end}
          required />
        <Input
          id="insert"
          inputMode="decimal"
          type="number" 
          step="any"
          label="Insert"
          value={splice.insert}
          onChange={onChange}
          error={errors.end}
          required />
        <button disabled={loading} type="submit">Submit</button>
      </form>
    </section>
  )
}

export default SpliceToolMenu
