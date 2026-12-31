import type { MaterialSchema } from "@mat3ra/esse/dist/js/types";

/** A plain material, with the stored fields esse's schema does not have. */
export type ExplorerMaterial = MaterialSchema & {
    description?: string;
    tags?: string[];
};
