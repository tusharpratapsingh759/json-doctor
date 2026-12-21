# JSON Doctor

A dependency-free command-line helper for validating, formatting, and exploring JSON files. It reads files locally and never changes the input.

## Usage

```sh
npm link
json-doctor check package.json
json-doctor format package.json
json-doctor keys package.json
```

## Commands

- `check <file>` parses the file and reports whether it contains valid JSON.
- `format <file>` prints readable, two-space-indented JSON to standard output.
- `keys <file>` lists nested object and array paths with their value types.

The input file is never overwritten. Use shell redirection to save formatted output to a separate file.
