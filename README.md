# TEST BRANCH
## Concept: Seed: Domain Entity + Use Case

**What this demonstrates:** This repository establishes the core of the application, a pure Domain Entity containing business state, and a Use Case governing how the outside world interacts with that entity, supported by a basic in-memory store.

**What was added to the project:** A base TypeScript project was initialized. A `Task` entity, a `CreateTaskUseCase`, and an in-memory `TaskStore` were created and wrapped in a minimal Express HTTP API. This acts as the raw material for future refactoring.

**Key file(s):** `src/Task.ts`, `src/CreateTaskUseCase.ts`, `src/index.ts`

**Design Patterns utilized:**
- **Domain Entity:** The `Task` class encapsulates state and identity.
- **Use Case (Interactor):** `CreateTaskUseCase` encapsulates the specific application logic.
- **Dependency Injection (Manual):** The `TaskStore` is injected into the Use Case via its constructor, rather than instantiated inside it. This decouples the logic from the data storage.
- **In-Memory Store:** A primitive precursor to the Repository Pattern.

**Tooling Adjustments for ESM:**
- `package.json`: Added `"type": "module"` to treat `.js` files as ES modules by default.
- `tsconfig.json`: Adjusted module settings (`NodeNext`) to output ES modules, requiring imports to include the `.js` extension (e.g., `import { Task } from './Task.js';`).
- `jest.config.cjs`: Renamed to `.cjs` because the project is ESM. Configured `ts-jest` to handle ESM and added a `moduleNameMapper` to resolve `.js` import paths back to `.ts` files during testing.

- **Execution Tooling:** `tsx` (`npx tsx src/index.ts`) is used instead of `ts-node`. In an ESM environment (`"type": "module"`), `ts-node` struggles to correctly resolve the `.js` extension imports back to the `.ts` source files without complex loader configurations. `tsx` natively understands both ESM and TypeScript, allowing seamless execution without module resolution errors.

**Why ES Modules over CommonJS?**
ES Modules are the official standard for JavaScript. They offer better static analysis, tree-shaking, and native ecosystem alignment. Adopting ESM early prevents painful migration debt later in the project lifecycle.
