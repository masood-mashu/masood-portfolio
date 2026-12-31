import { Component } from "react";

export default class Recovery extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="fallback">
        <h1>Mohammed Masood</h1>
        <p>The interactive portfolio couldn’t load. You can still reach me or explore my work.</p>
        <a href="/">Reload portfolio</a>
        <a href="/Mohammed-Masood-Resume.pdf">Résumé</a>
        <a href="https://github.com/masood-mashu">GitHub</a>
        <a href="mailto:masoodmashu03@gmail.com">Email</a>
      </main>
    );
  }
}
