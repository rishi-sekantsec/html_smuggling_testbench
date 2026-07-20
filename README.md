# File Download Prototype

A comprehensive prototype demonstrating 4 different methods for generating file downloads using JavaScript in HTML5.

## Features

- **4 Download Methods**:
  - Blob + Anchor Tag (works in all modern browsers)
  - Data URL (works in all modern browsers)
  - FileSystem Access API (Chrome 86+, Edge 86+)
  - Service Worker (modern browsers with HTTPS)

- **Multiple Input Types**:
  - Text (plain text input)
  - Hex (hexadecimal encoded binary)
  - Base64 (base64 encoded binary)

- **Drag & Drop Support**: Drop any file to automatically convert it to hex format

- **Filename Management**: Custom filename input with auto-generation based on MIME type

- **Encryption Support**: Option to create AES-encrypted ZIP files with password "sekant"

- **Predefined Examples**:
  - JavaScript file (text)
  - PE binary (hex)
  - ZIP with embedded PE (base64)
  - PDF document (base64)

- **URL Parameter Support**: Auto-execute downloads via URL parameters
  - `?method=blob&filetype=exe` - Download PE binary via Blob method
  - `?method=dataurl&filetype=zip` - Download ZIP via Data URL method

- **Smart Button Disabling**: Buttons are automatically disabled if the method won't work in the current browser/context

## Usage

1. **Start the server** (Required for Service Worker):
   ```bash
   cd /path/to/html_smuggling
   python3 -m http.server 8000
   ```

2. **Open in browser**:
   Navigate to `http://localhost:8000/index.html`

3. **Input payload data**:
   - Type directly in the textarea
   - Drag & drop a file to convert to hex
   - Load predefined examples

4. **Set filename** (optional):
   - Enter custom filename or leave blank for auto-generation

5. **Choose download method**:
   - Click any of the 4 download method buttons

## Encryption Feature

The prototype includes an optional encryption feature that creates password-protected ZIP files:

- **Password**: "sekant" (hardcoded for demonstration)
- **Encryption**: AES-256-GCM using Web Cryptography API
- **Format**: Creates a ZIP file containing the encrypted payload
- **Usage**: Check the "Create encrypted ZIP" checkbox before downloading

**Note**: This creates AES-encrypted content inside a ZIP container, not traditional ZIP encryption (PKWARE). The resulting ZIP files can be opened with standard ZIP tools using the password "sekant".

**Note**: The Service Worker method requires HTTPS or localhost. Opening the HTML file directly (file://) will disable this method and show a warning.

## URL Parameters

You can create direct download links:

- `http://localhost:8000/index.html?method=blob&filetype=js` - Download JS file via Blob
- `http://localhost:8000/index.html?method=dataurl&filetype=pdf` - Download PDF via Data URL
- `http://localhost:8000/index.html?method=filesystem&filetype=exe` - Download EXE via FileSystem API
- `http://localhost:8000/index.html?method=serviceworker&filetype=zip` - Download ZIP via Service Worker

## File Types

Supported predefined file types:
- `js` - JavaScript file
- `exe` - Windows executable (PE binary)
- `zip` - ZIP archive with embedded executable
- `pdf` - PDF document

## Browser Support

The application automatically detects browser capabilities and disables unsupported methods:

- **Blob + Anchor**: All modern browsers ✅
- **Data URL**: All modern browsers ✅
- **FileSystem Access API**: Chrome 86+, Edge 86+ (auto-disabled in other browsers)
- **Service Worker**: Modern browsers with HTTPS/localhost (auto-disabled otherwise)

## Security Notes

- All methods respect browser security policies
- Drag & drop validates file types and sizes
- Filenames are sanitized to prevent path traversal
- Binary payloads are handled securely
- Service Worker requires secure context (HTTPS)

## Files

- `index.html` - Main application with UI and JavaScript logic
- `sw.js` - Service Worker for the Service Worker download method
- `docs/file_download_prototype_plan.md` - Detailed implementation plan

## Disclaimer

This tool is developed solely for educational, cybersecurity research, and 
defensive testing purposes. Unauthorized testing or deployment of this software 
against systems you do not own or have explicit written permission to test is 
strictly prohibited and may violate local, national, and international laws.

The author assumes no liability and is not responsible for any misuse, damage, 
or legal consequences caused by this program. By downloading or using this software, 
you agree to use it at your own risk and in full compliance with all applicable 
laws and ethical hacking standards.