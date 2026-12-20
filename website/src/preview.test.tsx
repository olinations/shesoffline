import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderApp } from './test/render';

vi.mock('./analytics', () => ({ track: vi.fn() }));
vi.mock('./config/preview', () => ({ previewUnfinished: true }));

// `npm run dev:preview`: the unreviewed legal page is visible, clearly marked.
describe('preview mode', () => {
  it('shows the legal page with a review note', () => {
    renderApp('/legal');
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy & terms' })).toBeInTheDocument();
    expect(screen.getByText(/awaiting owner review/)).toBeInTheDocument();
  });
});
