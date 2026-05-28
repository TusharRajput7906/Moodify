import React from 'react'
import FaceExpression from './auth/FaceExpression'
import { RouterProvider } from 'react-router'
import { router } from './app.router'
import "./features/global.scss"
import { AuthProvider } from './auth/auth.context'
import { SongContextProvider } from './home/song.context'

const App = () => {
  return (
    <AuthProvider>
      <SongContextProvider>
        <RouterProvider router={router} />
      </SongContextProvider>
    </AuthProvider>
  )
}

export default App
