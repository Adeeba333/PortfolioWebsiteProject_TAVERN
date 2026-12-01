import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Games from './pages/Games.jsx'
import GameDetails from './pages/GameDetails.jsx'
import Wishlist from './pages/Wishlist.jsx'
import { Communities, Chatboard, MyChats } from './pages/Communities.jsx'
import Reviews from './pages/Reviews.jsx'
import Search from './pages/Search.jsx'
import Auth from './pages/Auth.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/games" element={<Games />} />
                <Route path="/game/:id" element={<GameDetails />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/communities" element={<Communities />} />
                <Route path="/community/:id" element={<Chatboard />} />
                <Route path="/chat" element={<MyChats />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/search" element={<Search />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<p className="py-20 text-center font-display text-2xl">This room does not exist. Head back to the tavern door.</p>} />
            </Route>
        </Routes>
    )
}