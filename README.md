# Release Craft

Generate grouped release notes from conventional commit-style lines. Input is a plain text file; no repository access is required.

## Usage

```sh
node index.js 1.2.0 changes.txt
```

Recognized groups are Features, Fixes, Documentation, and Other Changes.

## Test

```sh
npm test
```

## License

MIT
