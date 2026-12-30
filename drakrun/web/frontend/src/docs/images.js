// Sizes of the pictures in public/docs-img, so the page keeps its layout while they load.
export const IMAGES = {
    "report.webp": [1800, 1101],
    "report-executive.webp": [1800, 1101],
    "report-behaviour.webp": [1800, 1101],
    "report-network.webp": [1800, 1101],
    "report-indicators.webp": [1800, 1101],
    "report-code.webp": [1800, 1101],
    "report-memory.webp": [1800, 1101],
    "report-linux.webp": [1800, 1101],
    "report-light.webp": [1800, 1101],
    "graph.webp": [1800, 1098],
    "dashboard.webp": [1776, 1266],
    "threat-map.webp": [1776, 1266],
    "verification.webp": [1776, 1266],
    "scan.webp": [1776, 1266],
    "upload.webp": [1776, 1184],
    "url-check.webp": [1776, 1052],
    "case.webp": [1776, 817],
    "search.webp": [1776, 1050],
    "alerts.webp": [1776, 1266],
    "rules.webp": [1776, 1266],
    "live.webp": [1776, 1266],
};

export const imageUrl = (name) =>
    `${import.meta.env.BASE_URL || "/"}docs-img/${name}`;
