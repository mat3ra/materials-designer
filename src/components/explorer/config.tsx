import {
    type ExplorerColumn,
    type ExplorerSearch,
    CheckCell,
    ChipsCell,
    iconColumn,
    nameColumn,
} from "@mat3ra/cove/dist/mui-composed/components/entity-explorer";
import React from "react";

import { MaterialIcon } from "./columns/MaterialIcon";
import { getSpaceGroupSymbol } from "./columns/spaceGroup";
import type { ExplorerMaterial } from "./types";

/**
 * The fields every material has, in the default order. An app picks columns by name, and replaces one
 * with `{ ...MATERIAL_COLUMNS, icon }`. The ids are in the users' saved columns.
 */
export const MATERIAL_COLUMNS = {
    icon: {
        ...iconColumn((material) => <MaterialIcon material={material} />),
        fields: ["isNonPeriodic"],
    },
    name: {
        ...nameColumn,
        value: ({ name, formula }) => name || formula,
        fields: ["name", "formula"],
    },
    formula: {
        id: "formula",
        title: "Formula",
        sortBy: "formula",
        fields: ["formula"],
        value: ({ formula }) => formula,
    },
    unitCellFormula: {
        id: "unitCellFormula",
        title: "Unit Cell Formula",
        hideable: false,
        sortBy: "unitCellFormula",
        fields: ["unitCellFormula"],
        value: ({ unitCellFormula }) => unitCellFormula,
    },
    lattice: {
        id: "lattice",
        title: "Lattice",
        sortBy: "lattice.type",
        fields: ["lattice.type"],
        value: ({ lattice }) => lattice.type,
    },
    symmetry: {
        id: "symmetry",
        title: "Symmetry",
        fields: ["derivedProperties.name", "derivedProperties.spaceGroupSymbol"],
        value: getSpaceGroupSymbol,
    },
    tags: {
        id: "tags",
        title: "Tags",
        sortBy: "tags.0",
        fields: ["tags"],
        maxWidth: 800,
        value: ({ tags }) => tags?.join(", "),
        render: ({ tags }) => <ChipsCell items={tags} />,
    },
    isNonPeriodic: {
        id: "isNonPeriodic",
        title: "Non-periodic",
        sortBy: "isNonPeriodic",
        fields: ["isNonPeriodic"],
        render: ({ isNonPeriodic }) => <CheckCell isChecked={isNonPeriodic} />,
    },
    description: {
        id: "description",
        title: "Description",
        isHidden: true,
        sortBy: "description",
        fields: ["description"],
        value: ({ description }) => description,
    },
} satisfies Record<string, ExplorerColumn<ExplorerMaterial>>;

/** The fields of the advanced search. The first one is the default. */
export const MATERIAL_SEARCH_FIELDS: ExplorerSearch["fields"] = [
    { id: "formula" },
    { id: "name" },
    { id: "latticeType", field: "lattice.type" },
    {
        id: "spaceGroupSymbol",
        field: "derivedProperties",
        element: { where: { name: "symmetry" }, field: "spaceGroupSymbol" },
    },
    {
        id: "volume",
        field: "derivedProperties",
        type: "number",
        element: { where: { name: "volume" }, field: "value" },
    },
    {
        id: "density",
        field: "derivedProperties",
        type: "number",
        element: { where: { name: "density" }, field: "value" },
    },
    {
        id: "inchi",
        field: "derivedProperties",
        element: { where: { name: "inchi" }, field: "value" },
    },
    {
        id: "inchi_key",
        field: "derivedProperties",
        element: { where: { name: "inchi_key" }, field: "value" },
    },
    { id: "tags", type: "tags" },
];
