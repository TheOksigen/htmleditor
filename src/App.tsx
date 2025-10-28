import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import EditorPage from "./components/code-editor"

export default function App() {
  return (
    <Routes>
      {/* Default route → redirect */}
      <Route path="/" element={<Navigate to="/id/test1" />} />

      {/* Editor Page */}
      <Route path="/id/:id" element={<EditorPage />} />

      {/* 404 */}
      <Route path="*" element={<div>Page not found</div>} />
    </Routes>
  )
}
