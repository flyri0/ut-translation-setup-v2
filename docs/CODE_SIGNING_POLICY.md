# Code Signing Policy

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

## Team Roles

- **Committers and Reviewers:**
  - Bernardo Hoffmann ([@PitterG4](https://github.com/PitterG4))
  - Francisco Lyrio ([@flyri0](https://github.com/flyri0)) — *original author*
- **Approvers:**
  - Francisco Lyrio ([@flyri0](https://github.com/flyri0))
  - Bernardo Hoffmann ([@PitterG4](https://github.com/PitterG4))

All team members with repository write access or signing approval permissions use multi-factor authentication (MFA) on GitHub and SignPath.

## Build and Release Process

- Official release binaries are built automatically from tagged commits in this public repository using GitHub Actions on GitHub-hosted runners.
- Local developer builds are never submitted for code signing.
- Every signing request requires manual review and approval by an Approver before completion.

## Privacy Policy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

## Third-Party Components

This installer bundles unmodified upstream console binaries of **[GodotPCKExplorer v1.5.3](https://github.com/DmitriySalnikov/GodotPCKExplorer/releases/tag/v1.5.3)** by Dmitriy Salnikov (licensed under the [MIT License](https://github.com/DmitriySalnikov/GodotPCKExplorer/blob/master/LICENSE)) to apply the translation patch to the game's `.pck` archive.

- These upstream open-source binaries are **not** signed using this project's SignPath subscription; only the installer binary built from this repository's source code is signed.
- SHA-256 checksums of the bundled archives in `assets/` (matching the official v1.5.3 release):
  - `assets/GodotPCKExplorer_1.5.3_native-console-win-64.zip`: `C614822613A38A4FE9F538D627EC454AFE65D08009B56F07D5402D8C669A7F6C`
  - `assets/GodotPCKExplorer_1.5.3_native-console-linux-64.zip`: `516322F7BC4561108FAA975064F5A03DFE95C0287860863E0B6F604863F5BDBB`
