# n8n Custom Nodes Project - TribusN8n

## Project Overview
This is a custom n8n community nodes package built with TypeScript.

## Development Guidelines
- Follow n8n node development conventions
- Use TypeScript for all node implementations
- Keep credentials separate from node logic
- Test nodes locally before publishing

## Project Structure
```
├── nodes/           # Custom node implementations
├── credentials/     # Credential types for authentication
├── package.json     # Project configuration with n8n settings
├── tsconfig.json    # TypeScript configuration
└── gulpfile.js      # Build tasks
```

## Common Commands
- `npm run build` - Build the project
- `npm run dev` - Build in watch mode
- `npm run lint` - Run linting
- `npm link` - Link for local n8n testing
