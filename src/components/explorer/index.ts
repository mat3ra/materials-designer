/**
 * The public API of the explorer: import from here, not from its other files. It is not a part of
 * `exports.js`, so that who shows an explorer does not load the designer, and the other way round.
 */
export { getMaterialIcon } from "./columns/MaterialIcon";
export { MATERIAL_COLUMNS, MATERIAL_SEARCH_FIELDS } from "./config";
export type { MaterialExplorerProps } from "./MaterialExplorer";
export { MaterialExplorer } from "./MaterialExplorer";
export type { ExplorerMaterial } from "./types";
