import { findIconDefinition, IconName } from "@fortawesome/fontawesome-svg-core";
import { faMapMarker } from "@fortawesome/free-solid-svg-icons";

const warned = new Set<string>();

/** Keep an invalid configured glyph from aborting map/plugin initialization. */
export function resolveMarkerIcon(name: string, type: string) {
    const definition = typeof name === "string" && name.length
        ? findIconDefinition({ prefix: "fas", iconName: name as IconName })
        : undefined;
    if (definition) return definition;
    const key = JSON.stringify([type, typeof name, name]);
    if (!warned.has(key)) {
        warned.add(key);
        console.warn("Obsidian Leaflet: invalid marker icon; using map-marker fallback", { type, iconName: name });
    }
    return faMapMarker;
}
