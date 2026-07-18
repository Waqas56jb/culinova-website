import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('App crash:', error, info)
  }

  handleReload = () => {
    this.setState({ hasError: false })
    window.location.assign(window.location.pathname + window.location.search)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-snow px-4 text-center">
          <p className="font-display text-2xl font-bold text-ink">Something went wrong</p>
          <p className="max-w-md text-sm text-steel">Please reload this page to continue.</p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-lg bg-copper px-6 py-3 text-sm font-semibold text-white"
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
