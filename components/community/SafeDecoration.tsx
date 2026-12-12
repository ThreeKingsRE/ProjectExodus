'use client'

import { Component, type ReactNode } from 'react'

/**
 * Wraps purely decorative pieces (animated skies, canvases) so that if one
 * fails, for example because the browser blocks WebGL, only the decoration
 * disappears and the rest of the page keeps working.
 */
export class SafeDecoration extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    // Decoration only: nothing to report to the visitor.
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
