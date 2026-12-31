import { EntityIcon } from "@mat3ra/cove/dist/mui-composed/components/entity-explorer";
import Grain from "@mui/icons-material/Grain";
import Hub from "@mui/icons-material/Hub";
import React from "react";

import type { ExplorerMaterial } from "../types";

/** For an app that has its own icon cell. */
export function getMaterialIcon({ isNonPeriodic }: Pick<ExplorerMaterial, "isNonPeriodic">) {
    return isNonPeriodic ? Hub : Grain;
}

export function MaterialIcon({ material }: { material: ExplorerMaterial }) {
    return <EntityIcon icon={getMaterialIcon(material)} />;
}
