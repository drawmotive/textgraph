export * from '../index.js';

/** Resolves relative PNG paths within the source document directory. */
export declare function createLocalPngResolver(directory?: string): (path: string) => Promise<Uint8Array>;

/** The workspace development command may select local native assets through
 * DRAWMOTIVE_TEXTGRAPH_RUNTIME; ordinary Node loading uses packaged assets. */
export declare const platform: 'node';
