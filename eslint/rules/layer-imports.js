'use strict';

const path = require('path');

/**
 * Resolves a local import path to an absolute path.
 * Returns null when the import is an npm package.
 *
 * Handles:
 *   - Relative imports  → starts with "." or ".."
 *   - src/* path alias  → starts with "src/"
 *   - Everything else   → npm package (returns null)
 */
function resolveImport(importPath, currentFileDir, projectRoot) {
  if (importPath.startsWith('.')) {
    return path.resolve(currentFileDir, importPath);
  }

  if (importPath.startsWith('src/')) {
    return path.resolve(projectRoot, importPath);
  }

  return null;
}

/**
 * Returns layer metadata for an absolute file path inside the src directory.
 *
 * Possible layers: "shared" | "entities" | "features" | "app" | "unknown"
 *
 * For "entities", also returns:
 *   - entityName: the entity folder name (e.g. "assets")
 *   - isIndex:    true when the import targets the public barrel (index file or
 *                 just the entity folder itself), false for internal files
 */
function getLayerInfo(absolutePath, srcDir) {
  const relative = path.relative(srcDir, absolutePath);
  const parts = relative.split(path.sep);

  const lastPartNoExt = parts[parts.length - 1].replace(/\.(ts|tsx|js|jsx)$/, '');

  switch (parts[0]) {
    case 'shared':
      return { layer: 'shared' };

    case 'entities': {
      if (parts.length < 2) return { layer: 'unknown' };

      const entityName = parts[1];

      // Import targets just the entity folder (e.g. "src/entities/assets") or
      // explicitly imports the index file (e.g. "src/entities/assets/index")
      const isIndex =
        parts.length === 2 || (parts.length === 3 && lastPartNoExt === 'index');

      return { layer: 'entities', entityName, isIndex };
    }

    case 'features':
      return { layer: 'features', featureName: parts[1] };

    case 'app':
      return { layer: 'app' };

    default:
      return { layer: 'unknown' };
  }
}

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Enforce layer-based import restrictions (FSD-like architecture)',
      recommended: true,
    },
    schema: [],
    messages: {
      sharedNoLocalImport:
        '"shared" files can only import from npm packages or other "shared" files. ' +
        'Importing from "{{imported}}" is not allowed.',

      entitiesCrossImport:
        '"entities" files cannot import from a different entity. ' +
        'Cross-entity imports (entities/{{imported}} → entities/{{current}}) are forbidden.',

      entitiesDisallowedLayer:
        '"entities" files can only import from "shared" or npm packages. ' +
        'Importing from "{{imported}}" is not allowed.',

      featureInternalEntityImport:
        '"features" files must only import from the public barrel of an entity ' +
        '(entities/*/index). Importing internal entity files is forbidden.',

      featureDisallowedLayer:
        '"features" files can only import from "shared", "entities/*/index", or npm packages. ' +
        'Importing from "{{imported}}" is not allowed.',
    },
  },

  create(context) {
    const filename = context.filename ?? context.getFilename();

    // Walk up the directory tree to find the "src" folder.
    const srcDir = (() => {
      let dir = path.dirname(filename);
      while (dir !== path.dirname(dir)) {
        if (path.basename(dir) === 'src') return dir;
        dir = path.dirname(dir);
      }
      return null;
    })();

    // File is outside the src directory – skip.
    if (!srcDir) return {};

    const projectRoot = path.dirname(srcDir);
    const currentFileDir = path.dirname(filename);
    const currentLayer = getLayerInfo(filename, srcDir);

    // Only enforce rules for the layers we care about.
    if (!['shared', 'entities', 'features'].includes(currentLayer.layer)) {
      return {};
    }

    return {
      ImportDeclaration(node) {
        const importPath = node.source.value;
        const resolvedPath = resolveImport(importPath, currentFileDir, projectRoot);

        // npm package – always allowed in every layer.
        if (resolvedPath === null) return;

        const importedLayer = getLayerInfo(resolvedPath, srcDir);

        // ── Rule 1 ───────────────────────────────────────────────────────────
        // shared → npm + other shared files
        if (currentLayer.layer === 'shared') {
          if (importedLayer.layer !== 'shared') {
            context.report({
              node,
              messageId: 'sharedNoLocalImport',
              data: { imported: importedLayer.layer },
            });
          }
          return;
        }

        // ── Rules 2 & 3 ──────────────────────────────────────────────────────
        // entities → shared + npm + same-entity internal files
        if (currentLayer.layer === 'entities') {
          if (importedLayer.layer === 'entities') {
            if (importedLayer.entityName !== currentLayer.entityName) {
              context.report({
                node,
                messageId: 'entitiesCrossImport',
                data: {
                  imported: importedLayer.entityName,
                  current: currentLayer.entityName,
                },
              });
            }
            // Same-entity import – allowed.
          } else if (importedLayer.layer !== 'shared') {
            context.report({
              node,
              messageId: 'entitiesDisallowedLayer',
              data: { imported: importedLayer.layer },
            });
          }
          return;
        }

        // ── Rule 4 ───────────────────────────────────────────────────────────
        // features → shared + entities/*/index + npm
        if (currentLayer.layer === 'features') {
          if (importedLayer.layer === 'entities') {
            if (!importedLayer.isIndex) {
              context.report({ node, messageId: 'featureInternalEntityImport' });
            }
            // Public barrel import – allowed.
          } else if (importedLayer.layer !== 'shared') {
            context.report({
              node,
              messageId: 'featureDisallowedLayer',
              data: { imported: importedLayer.layer },
            });
          }
        }
      },
    };
  },
};
