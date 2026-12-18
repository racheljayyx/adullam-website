import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Give from './pages/Give.jsx'
import NotFound from './pages/NotFound.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import { WATCH_PARTIES_ENABLED } from './config/features.js'

const WatchPartyPreferences = lazy(() => import('./pages/WatchPartyPreferences.jsx'))

function createWatchPartyRoutes() {
  const WatchParties = lazy(() => import('./pages/WatchParties.jsx'))
  const HostWatchParty = lazy(() => import('./pages/HostWatchParty.jsx'))
  const WatchPartyDetails = lazy(() => import('./pages/WatchPartyDetails.jsx'))
  const WatchPartyVerify = lazy(() => import('./pages/WatchPartyVerify.jsx'))
  const AdminWatchParties = lazy(() => import('./pages/AdminWatchParties.jsx'))

  return [
    {path: 'watch-parties', element: <WatchParties /> },
    {path: 'watch-parties/host', element: <HostWatchParty /> },
    {path: 'watch-parties/verify', element: <WatchPartyVerify /> },
    {path: 'watch-parties/:id', element: <WatchPartyDetails /> },
    {path: 'admin/watch-parties', element: <AdminWatchParties /> },
  ]
}

const redirectToPrograms = <Navigate to='/#programs' state={{ scrollToPrograms: true }} replace />

const watchPartyRoutes = WATCH_PARTIES_ENABLED ? createWatchPartyRoutes() : [
  {path: 'watch-parties/*', element: redirectToPrograms },
  {path: 'admin/watch-parties/*', element: redirectToPrograms },
]

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {index: true, element: <Home /> }, 
      {path: 'Give', element: <Give /> },
      // Existing email links still let subscribers change preferences or unsubscribe.
      {path: 'watch-parties/preferences', element: <WatchPartyPreferences /> },
      ...watchPartyRoutes,
      {path: '*', element: <NotFound /> },
    ],
  },
])

function App() {

  return (
    <Suspense fallback={<div className='min-h-[60vh] bg-[#F7F3EF] px-5 py-24 text-center' role='status'>Loading…</div>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App
