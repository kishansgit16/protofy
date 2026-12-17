# Protofy roadmap

1. STL viewer and CAD workspace UI.
2. Parametric CAD API with constrained model schemas and CadQuery.
3. Prompt interpreter producing validated JSON specifications.
4. Organic mesh provider adapter.
5. Mesh inspection, repair and printability checks.
6. MCP server with tools, resources and prompts.
7. Projects, storage, generation history and deployment.

## Safety and reliability
- Never execute arbitrary model-generated code in the API process.
- Run CAD/mesh operations in isolated workers with time and memory limits.
- Treat watertightness as one validation signal, not a guarantee of print success.
- Store units and coordinate system metadata with every generated asset.
