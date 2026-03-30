# asarUnpack Configuration Verification

## Task 6.2: 配置asarUnpack选项

### Configuration Summary

The electron/server directory has been configured to remain accessible for child process forking by:

1. **Excluding from asar packaging**: The `electron/server/**/*` pattern is excluded from the `files` array
2. **Including in extraResources**: The server directory is configured in `extraResources` to be copied to `resources/server/`

### Configuration Details

```json
{
  "build": {
    "files": [
      "electron/**/*",
      "!electron/dist/**/*",
      "!electron/server/**/*",
      // ... other exclusions
    ],
    "extraResources": [
      {
        "from": "electron/server",
        "to": "server",
        "filter": ["**/*", "!src/**/*"]
      }
    ]
  }
}
```

### Why This Approach?

1. **extraResources vs asarUnpack**: 
   - `asarUnpack` is used to unpack files FROM the asar archive
   - `extraResources` copies files OUTSIDE the asar archive entirely
   - Since the server needs to be forked as a child process, it's better to keep it completely outside asar

2. **Files Exclusion**:
   - By excluding `!electron/server/**/*` from the `files` array, we prevent the server from being included in the asar archive
   - The server is then copied via `extraResources` to `resources/server/`

3. **Runtime Path Resolution**:
   - In production, the server is accessed via `process.resourcesPath + '/server/index.js'`
   - This path points to the extraResources location, not inside the asar archive

### Verification Steps

To verify this configuration works correctly:

1. Build the application: `npm run pack:dir`
2. Check the output directory: `dist-electron/win-unpacked/resources/`
3. Verify the following structure:
   ```
   resources/
   ├── app.asar              # Main application code (main.js, preload.js)
   ├── app.asar.unpacked/    # (should be minimal or empty)
   ├── server/               # Server directory (NOT in asar)
   │   ├── index.js
   │   ├── routes/
   │   └── node_modules/
   ├── dist/                 # Frontend static files
   └── app.ico               # Application icon
   ```

4. The server directory should be directly accessible at `resources/server/`, not inside `app.asar`

### Requirements Satisfied

- **Requirement 3.3**: Backend server's production dependencies are included via extraResources
- **Requirement 6.3**: All required npm packages are included in the packaged application
- **Requirement 2.2**: Backend server code is properly included in the build

### Related Files

- `package.json`: Contains the build configuration
- `electron/main.js`: Uses `process.resourcesPath` to locate the server in production
- `scripts/prebuild.cjs`: Prepares the server directory for packaging

