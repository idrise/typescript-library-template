# Project Name

A brief description of your project.

## Installation

```bash
npm install your-package-name
```

## Usage

```typescript
import { hello } from 'your-package-name';

console.log(hello()); // 'Hello, world!'
```

## Publishing

This project is configured for fully automated publishing to both NPM and JSR.

### How it Works

The publishing workflow is triggered on every push to the `main` branch. It will automatically:
1.  Check the version number in `package.json`.
2.  Check if this version has already been published to NPM and JSR.
3.  If the version is new, it will be published to both registries.

### How to Publish a New Version

1.  **Create a new branch** for your changes.
2.  **Make your changes** and commit them.
3.  **Bump the version** in `package.json` using the `npm version` command:
    ```bash
    npm version <patch|minor|major>
    ```
    This will also create a git tag for the new version.
4.  **Push your branch and tags** to GitHub and open a pull request.
5.  **Merge the pull request** into `main`.

Once your pull request is merged, the automated publishing workflow will take care of the rest.

### First-Time Setup: Trusted Publishing

This project uses OIDC for secure, tokenless publishing. Before you can publish for the first time, you need to configure trusted publishing on both NPM and JSR. This is a one-time setup.

#### NPM Trusted Publishing Setup

1.  **Navigate to your package on npmjs.com.**
2.  Go to the "Package Settings" tab.
3.  In the "Trusted Publisher" section, click "Add trusted publisher".
4.  Select "GitHub Actions" as the publisher.
5.  In the form, fill in the following details:
    *   **GitHub Owner:** Your GitHub username or organization name.
    *   **GitHub Repository:** The name of this repository.
    *   **Workflow name:** `publish.yml`
6.  Click "Save".

For more details, see the [official npm documentation on trusted publishing](https://docs.npmjs.com/trusted-publishers).

#### JSR Trusted Publishing Setup

1.  **Navigate to your package on jsr.io.**
2.  Go to the "Settings" tab.
3.  In the "GitHub Actions" section, click "Link repository".
4.  Enter the name of this repository (`<owner>/<repo>`) and click "Link".

JSR will automatically detect that you are publishing from GitHub Actions and use OIDC for authentication. For more details, see the [official JSR documentation on publishing](https://jsr.io/docs/publishing-packages#publishing-from-github-actions).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the ISC License.
