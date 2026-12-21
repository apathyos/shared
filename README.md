# @apathyos/shared

**One vocabulary for the apathyos ecosystem, with the helpers that keep it consistent.**

A common foundation for apathyos modules: shared descriptions of data and a
compact set of general-purpose helpers that would otherwise be duplicated across
projects.

The package exists so that modules can speak the same language. When several
projects interpret the same concept the same way, they compose more easily and
spend less effort translating representations at their boundaries.

## What it provides

- **Shared vocabulary:** common data shapes, enumerations and utility types that
  describe concepts used across the ecosystem.
- **Reusable helpers:** small, focused routines for working with values,
  collections, strings and time.
- **Independent parts:** each capability is available on its own, so using one
  does not require the others.
- **Predictable surface:** every part has a clear purpose and is meant to be used
  as-is, without configuration of its own.

Everything is exposed through focused entry points, so a consumer imports
exactly what it needs. The contents follow what the ecosystem genuinely shares,
and may grow as modules evolve while the purpose of the package stays the same.

## How it fits

```text
apathyos modules  --->  @apathyos/shared  --->  focused entry points
      ^                                            |
      |____________________________________________|
             shared concepts and helpers
```

- **The package** keeps the shared vocabulary and the helpers built on it.
- **Consumers** keep their own domain logic and choose which parts to use.
- **The ecosystem** determines what is common enough to live here.

## Installation

```sh
npm install @apathyos/shared
```

## Usage

Import from the entry point that matches what you need:

```ts
import { ... } from '@apathyos/shared/<entry>';
```

Entry points are independent: using one does not require another. Helpers may
build on the shared descriptions inside the package, but they do not impose them
on the consumer.

## Project structure

The package is written in TypeScript and published as ESM. Source code lives in
`lib/`, with one directory per entry point, and the build output goes to `dist/`.
To build the package:

```sh
npm run build
```

A Nix flake provides a development shell with the required toolchain:

```sh
nix develop
```

## Contributing

Contributions are welcome. Keep additions genuinely shared: a concept or helper
belongs here when more than one module needs the same thing, and each part
should stay small, focused and independent of the others.

## License

Released under [AGPL-3.0-only](https://www.gnu.org/licenses/agpl-3.0.html).
