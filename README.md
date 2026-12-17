# Protofy

**Imagine it. Generate it. Print it.**

Protofy is a hybrid prompt-to-3D workspace. The initial foundation includes a CAD-inspired browser UI and a real STL viewer powered by Three.js.

## Current capabilities
- CAD-style dark workspace with prompt panel, model inspector and viewport.
- Import and view local STL files in the browser.
- Orbit, zoom and inspect geometry.
- Solid / wireframe display toggle.
- Download the currently loaded STL.
- CAD and Organic mode selectors (generation adapters are not connected yet).

## Planned architecture
- Next.js + TypeScript frontend
- Three.js / React Three Fiber viewer
- FastAPI geometry API
- CadQuery parametric CAD engine
- Provider adapter for organic text-to-3D generation
- Trimesh / Manifold validation pipeline
- MCP server exposing generation, inspection and export tools

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Status
This is the initial frontend foundation. Prompt submission currently records the prompt and reports that the generation engine needs to be connected. No AI-generated geometry or printability validation is claimed in this version.
