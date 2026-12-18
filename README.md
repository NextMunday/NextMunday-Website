# NextMunday website

## Overview

Marketing site for [nextmunday.com](https://nextmunday.com). NextMunday is Derek Munday's fractional CTO and privacy-first IT consulting practice for SMEs. The public pages describe the Data Ownership Scorecard and the later discovery, architecture, cybersecurity, and ongoing services. Fees are not published here.

## Tech stack

- **Next.js** App Router with static export (`output: "export"`)
- **Material UI** for the design system, including light and dark mode
- **MDX** for the terms, privacy, and cookie pages
- **Firebase Hosting** for deploy and pull-request previews

## Getting started

From `website/`:

```bash
npm install
npm run dev
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build
```

The production build writes static files to `website/out`.

Public copy lives in `website/src/content/site.ts`. Contact links use `hello@nextmunday.com`. Do not add prices unless they have been confirmed for publication.

## Contributing

Contributions welcome. If you have any suggestions or improvements, please submit an issue or create a pull request. To get started, please follow the guidelines below:

### Development environment

To ensure a consistent development environment, this project uses a [development container](/.devcontainer/devcontainer.json). This allows contributors to develop the project in a standardized and isolated environment.

1. **Setup Development Container**: Make sure you have [Docker](https://docs.docker.com/get-started/introduction/get-docker-desktop/) and [Visual Studio Code](https://code.visualstudio.com/download) installed.
2. **Open the Repository in VS Code**: Clone the repository and open it in VS Code.
3. **Development Container**: When you open the repository, VS Code should automatically prompt you to reopen the project in the development container. If not, you can manually select **"Reopen in Container"** from the Command Palette `Ctrl+Shift+P`.

### Contributor guidance

For detailed guidelines on contributing to the project, please refer to the [Contributor Guidance Documentation](./docs/contributor-guides).

Project Contributor Guidance Documentation covers the following topics:
- How to submit a Pull Request
- Coding Standards
- Testing and Validation
- Issue and Feature Request Submission

---

Following the preceding steps ensures a smooth and productive development process. If you have any questions, please feel free to reach out.

## License

No license for use.

## Contact

NextMunday — [hello@nextmunday.com](mailto:hello@nextmunday.com) — [LinkedIn](https://www.linkedin.com/company/nextmunday/)

Project link: [https://github.com/NextMunday/NextMunday-Website](https://github.com/NextMunday/NextMunday-Website)
