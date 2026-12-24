import StikeThroughIcon from '../../icons/StikeThroughIcon/StikeThroughIcon'

function StrikeThroughButton({  }) {

  return (
    <button className={`${styles.boldButton} ${fontWeight === 'bold' ? styles.isActive : ''} `} onClick={onClick} type="button" aria-label="bold">
      <StikeThroughIcon size={16} />
    </button>
  )
}

export default StrikeThroughButton
