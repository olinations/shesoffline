import { Component, type ReactNode } from 'react';
import { content } from '../../config/content';

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-32 text-center">
        <h1 className="text-5xl">{content.error.title}</h1>
        <p className="text-espresso">{content.error.body}</p>
        {/* A full page load recovers from whatever state caused the error. */}
        <a href="/" className="button-secondary">
          {content.error.cta}
        </a>
      </div>
    );
  }
}
