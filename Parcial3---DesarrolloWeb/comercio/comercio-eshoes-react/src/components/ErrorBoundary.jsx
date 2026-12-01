import { Component } from 'react'

// Muestra el error en pantalla en vez de dejar la página en blanco
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <pre style={{ padding: 20, color: 'crimson', whiteSpace: 'pre-wrap' }}>
          {String(this.state.error)}
        </pre>
      )
    }
    return this.props.children
  }
}
