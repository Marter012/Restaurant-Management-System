import { createGlobalStyle, css } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap');

  :root {
    /* Superficies */
    --color-background: #F6F7F3;
    --color-surface: #FFFFFF;
    --color-surface-hover: #EEF2EB;
    --color-surface-muted: #E4EAE1;

    /* Texto */
    --color-text: #24332C;
    --color-text-secondary: #68776E;
    --color-text-light: #929D95;
    --color-white: #FFFFFF;

    /* Identidad Boutique de Sabores */
    --color-primary: #183A30;
    --color-primary-hover: #102F27;
    --color-primary-soft: #E7EFE4;
    --color-accent: #B9D98A;
    --color-primary-deep: #17372D;

    /* Sidebar */
    --color-sidebar-text: #F4F6EF;
    --color-sidebar-muted: var(--color-text-light);
    --color-sidebar-icon: var(--color-white);
    --color-sidebar-border: rgb(255 255 255 / 18%);
    --color-sidebar-border-strong: var(--color-sidebar-border);
    --color-sidebar-hover: rgb(255 255 255 / 7%);
    --color-sidebar-active: #315947;
    --color-sidebar-card: var(--color-sidebar-hover);
    --color-sidebar-avatar: var(--color-sidebar-border);
    --color-sidebar-scroll: var(--color-sidebar-border);

    /* Bordes y estados */
    --color-border: #DDE5DA;
    --color-border-strong: var(--color-border);
    --color-success: #53C269;
    --color-success-soft: color-mix(in srgb, var(--color-success) 14%, var(--color-white));
    --color-danger: #E5484D;
    --color-danger-soft: color-mix(in srgb, var(--color-danger) 12%, var(--color-white));
    --color-warning: #C58A3A;
    --color-warning-soft: color-mix(in srgb, var(--color-warning) 14%, var(--color-white));

    /* Tipografía */
    --font-family-base: 'Inter', sans-serif;
    --font-family-heading: 'Manrope', sans-serif;
    --font-family-description: 'Source Sans 3', sans-serif;
    --font-size-xs: 0.75rem;
    --font-size-sm: 0.875rem;
    --font-size-md: 1rem;
    --font-size-lg: 1.125rem;
    --font-size-xl: 1.375rem;
    --font-size-2xl: 1.75rem;
    --font-size-3xl: 2.25rem;

    /* Geometría y movimiento */
    --radius-sm: 6px;
    --radius-md: 10px;
    --radius-lg: 14px;
    --radius-xl: 20px;
    --transition-fast: 150ms ease;
    --transition-normal: 200ms ease;
    --transition-slow: 300ms ease;
    --sidebar-width: 300px;
    --sidebar-width-tablet: 280px;
    --sidebar-width-mobile: 100%;
  }


  

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    width: 100%;
    min-height: 100%;
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  html,
  body,
  #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
    padding: 0;
  }


  

  body {
    min-width: 320px;
    background: var(--color-background);
    color: var(--color-text);

    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    line-height: 1.55;

    font-synthesis: none;
    text-rendering: optimizeLegibility;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }


  

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-top: 0;
    color: var(--color-text);
    font-family: var(--font-family-heading);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.25;
  }

  h1 {
    font-size: var(--font-size-3xl);
  }

  h2 {
    font-size: var(--font-size-2xl);
  }

  h3 {
    font-size: var(--font-size-xl);
  }


  

  p,
  small,
  figcaption {
    font-family: var(--font-family-description);
    color: var(--color-text-secondary);
  }

  small {
    font-size: var(--font-size-xs);
  }


  

  button {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    cursor: pointer;
    border-radius: var(--radius-sm);

    transition:
      background-color var(--transition-normal),
      border-color var(--transition-normal),
      color var(--transition-normal),
      box-shadow var(--transition-normal),
      transform var(--transition-fast);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }


  

  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-fast);
  }

  a:hover {
    color: var(--color-primary-hover);
  }


  

  input,
  select,
  textarea {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-text);
  }

  input::placeholder,
  textarea::placeholder {
    color: var(--color-text-light);
    opacity: 1;
  }

  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible,
  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  input[type="checkbox"],
  input[type="radio"] {
    accent-color: var(--color-primary);
    cursor: pointer;
  }

  label {
    color: var(--color-text-secondary);
    font-family: var(--font-family-base);
    font-weight: 600;
  }


  

  table {
    width: 100%;
    border-collapse: collapse;
    color: var(--color-text);
    font-family: var(--font-family-base);
  }

  th {
    color: var(--color-text-secondary);
    font-size: var(--font-size-xs);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  th,
  td {
    border-bottom: 1px solid var(--color-border);
  }


  

  img,
  svg {
    max-width: 100%;
  }


  

  ::selection {
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }


  

  * {
    scrollbar-width: thin;
    scrollbar-color: var(--color-border-strong) transparent;
  }

  *::-webkit-scrollbar {
    width: 7px;
    height: 7px;
  }

  *::-webkit-scrollbar-track {
    background: transparent;
  }

  *::-webkit-scrollbar-thumb {
    border-radius: 20px;
    background: var(--color-border-strong);
  }

  *::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-light);
  }


  

  @media (max-width: 620px) {
    body {
      font-size: var(--font-size-sm);
    }

    h1 {
      font-size: var(--font-size-2xl);
    }

    h2 {
      font-size: var(--font-size-xl);
    }
  }


  

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export const InputStyles = css`
  input,
  select,
  textarea {
    background-color: var(--color-surface);
    color: var(--color-text);
  }
`;