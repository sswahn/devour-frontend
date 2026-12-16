import HomeButton from './HomeButton/HomeButton'
import SearchButton from './SearchButton/SearchButton'
import CreateButton from './CreateButton/CreateButton'
import NotificationsButton from './NotificationsButton/NotificationsButton'
import ProfileButton from './ProfileButton/ProfileButton'
import styles from './MobileNav.module.css'

function MobileNav() {
  return (
    <nav className={styles.navigation} aria-label="main navigation">
      <div>
        <HomeButton />  
        <SearchButton />
        <CreateButton />
        <NotificationsButton />
        <ProfileButton />
      </div>
    </nav>
  )
}

export default MobileNav
