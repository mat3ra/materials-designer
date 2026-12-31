import type { ExplorerMaterial } from "../types";

export function getSpaceGroupSymbol({ derivedProperties = [] }: ExplorerMaterial) {
    return derivedProperties
        .map((property) => (property.name === "symmetry" ? property.spaceGroupSymbol : undefined))
        .find((symbol) => symbol !== undefined);
}
