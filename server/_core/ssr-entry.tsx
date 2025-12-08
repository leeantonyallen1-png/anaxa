import React from 'react';
import { renderToString } from 'react-dom/server';
import { Router } from 'wouter';
import App from '../../client/src/App';

// Make React available globally for JSX runtime
if (typeof globalThis !== 'undefined') {
  (globalThis as any).React = React;
}

export interface SSRResult {
  html: string;
  error?: string;
}

// Static location hook for SSR - tells wouter what URL to render
const staticLocationHook = (path: string) => () => [path, () => {}] as [string, (to: string) => void];

/**
 * Render the React app to HTML string for SSR
 * @param url - The request URL to render
 * @returns SSR result with rendered HTML
 */
export function renderApp(url: string): SSRResult {
  try {
    // Provide the URL to wouter via Router component
    const html = renderToString(
      <Router hook={staticLocationHook(url)}>
        <App />
      </Router>
    );
    
    return { html };
  } catch (error: any) {
    console.error('[SSR] Error rendering app:', error);
    return { 
      html: '', 
      error: error.message 
    };
  }
}
