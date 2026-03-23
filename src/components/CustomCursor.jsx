/**
 * components/CustomCursor.jsx
 * The circular cursor dot — rendered once at root level.
 * Actual movement logic lives in hooks/useCustomCursor.js.
 */
import React from 'react'

export default function CustomCursor() {
  return <div id="custom-cursor" aria-hidden="true" />
}
