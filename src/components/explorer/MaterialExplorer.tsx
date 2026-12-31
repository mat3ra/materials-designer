import {
    type EntityExplorerProps,
    type ExplorerColumn,
    type ExplorerSet,
    EntityExplorer,
} from "@mat3ra/cove/dist/mui-composed/components/entity-explorer";
import React from "react";

import { MATERIAL_COLUMNS } from "./config";
import type { ExplorerMaterial } from "./types";

const DEFAULT_COLUMNS: ExplorerColumn<ExplorerMaterial>[] = Object.values(MATERIAL_COLUMNS);

export interface MaterialExplorerProps<
    Entity extends ExplorerMaterial,
    EntitySet extends ExplorerSet,
> extends Omit<EntityExplorerProps<Entity, EntitySet>, "entityName" | "columns"> {
    /**
     * Default: all of `MATERIAL_COLUMNS`. An app whose materials have more fields passes a list made
     * of these and its own. Memoized, or a module-level constant.
     */
    columns?: ExplorerColumn<NoInfer<Entity>, NoInfer<EntitySet>>[];
}

/** cove's `EntityExplorer` of plain materials. */
export function MaterialExplorer<Entity extends ExplorerMaterial, EntitySet extends ExplorerSet>({
    columns = DEFAULT_COLUMNS,
    ...explorerProps
}: MaterialExplorerProps<Entity, EntitySet>) {
    return (
        <EntityExplorer<Entity, EntitySet>
            // eslint-disable-next-line react/jsx-props-no-spreading
            {...explorerProps}
            entityName="Material"
            columns={columns}
        />
    );
}
