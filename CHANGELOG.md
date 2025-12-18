# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-18

### 🎉 First Stable Release

This is the first stable release of **n8n-nodes-flexygo**, providing full integration with the Flexygo low-code platform.

### Features

#### Resources

- **Context** - Get context variables of the current authenticated user
- **List** - Query data from Flexygo entities
  - Get list data directly from an entity
  - Get list data using a predefined Flexygo view
  - Pagination support (page, pageSize)
  - Filtering with WHERE clauses
  - Sorting with ORDER BY
- **Object** - Full CRUD operations on Flexygo entities
  - **Create** - Insert new records with custom fields
  - **Read** - Get records by ID or filter
  - **Update** - Modify existing records by ID or filter
  - **Delete** - Remove records by ID or filter
- **Process** - Execute Flexygo business processes
  - Execute standalone processes with parameters
  - Execute processes in object context (by ID or filter)
- **Schema** - Retrieve metadata and definitions
  - Get entity schema
  - Get view schema

#### Authentication

- OAuth2 password grant authentication
- Automatic token refresh using refresh tokens
- Secure credential storage with hidden token fields
- Connection testing during credential setup

#### Other Features

- Respects Flexygo's security model and user permissions
- Support for `continueOnFail` mode
- Proper error handling and error messages
- Execution metadata for workflow debugging

### Technical Details

- Built with TypeScript
- Compatible with n8n version 1.0.0 or later
- Requires Flexygo version 8.5 or later
- Node.js 18.10+ required

---

## [0.1.5] - Previous Development Versions

Pre-release development versions with incremental features and bug fixes.
