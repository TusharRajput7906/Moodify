import React from 'react'
import FaceExpression from '../../auth/FaceExpression'
import Player from '../../auth/components/Player'
import { useAuth } from '../../auth/hooks/useAuth'
import '../style/home.scss'

const Home = () => {
  const { user, handleLogout } = useAuth();

  return (
    <div className="home">
      <header className="home__nav">
        <div className="home__brand">
          <span className="home__brand-icon">🎵</span>
          <span className="home__brand-name">Moodify</span>
        </div>
        <div className="home__nav-right">
          {user && <span className="home__user">@{user.username}</span>}
          <button className="home__logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="home__main">
        <section className="home__detector">
          <FaceExpression />
        </section>
        <section className="home__player-pane">
          <Player />
        </section>
      </main>
    </div>
  )
}

export default Home
