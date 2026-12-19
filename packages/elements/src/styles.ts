import { unsafeCSS } from 'lit';
import { sweepframeCss } from './generated/styles.js';

/** One CSSResult shared by every element, so the browser builds a single stylesheet. */
export const sweepframeStyles = unsafeCSS(sweepframeCss);
