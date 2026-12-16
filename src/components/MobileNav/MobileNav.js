import HomeButton from './HomeButton/HomeButton'
import SearchButton from './SearchButton/SearchButton'
import CreateButton from './CreateButton/CreateButton'
import NotificationsButton from './NotificationsButton/NotificationsButton'
import ProfileButton from './ProfileButton/ProfileButton'
import styles from './MobileNav.module.css'

function MobileNav() {
  return (
    <section className={styles.navigation}>
      <nav aria-label="Main">
        <HomeButton />  
        <SearchButton />
        <CreateButton />
        <NotificationsButton />
        <ProfileButton />
      </nav>
    </section>
  )
}

export default MobileNav
