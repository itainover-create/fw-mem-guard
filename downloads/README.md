# Linker Map Viewer 1.0.0 for VS Code

[Download the VSIX](https://github.com/itainover-create/fw-mem-guard/raw/refs/heads/main/downloads/linker-map-viewer-1.0.0.vsix) · [Checksums](SHA256SUMS) · [License](LICENSE.txt)

Compare GNU ld map files and check linker scripts locally. This extension is free for individuals and organizations. Its identifier is `fwmemguard.linker-map-viewer`. It is separate from FW Mem Guard.

## Verify the download

The SHA-256 of `linker-map-viewer-1.0.0.vsix` is

```text
f06d3c2063a325ac92726a754d2f0e03af8d2b3be517f5069600c7db09f5ac5f
```

Run the command for your system from the folder containing the download. Check that the digest matches before installing.

| System | Command |
|---|---|
| Windows PowerShell | `Get-FileHash .\linker-map-viewer-1.0.0.vsix -Algorithm SHA256` |
| Linux | `sha256sum linker-map-viewer-1.0.0.vsix` |
| macOS | `shasum -a 256 linker-map-viewer-1.0.0.vsix` |

## Try it in VS Code 1.85 or newer

1. In the Command Palette, choose **Extensions: Install from VSIX...** and select the downloaded file. Follow your organization’s software policy for direct installations.
2. Run **Linker Map: Open the Example** to compare the bundled builds.
3. Open a GNU ld `.map` file, then rebuild to see the change. Open a `.ld` file for script diagnostics.

[Read the 20 checks](https://itainover-create.github.io/fw-mem-guard/linker-script-checker.html#checks) · [Open the web viewer](https://itainover-create.github.io/fw-mem-guard/linker-map-viewer.html)

The extension works offline. Review exported paths and symbol names before sharing a report. The license in this folder covers the extension. The main FW Mem Guard license is separate.
