## Release process

When a Conventional Commit is merged into `main`, the release workflow runs in dry-run mode. Its Actions log shows the
calculated next version for review; it does not create a tag or publish anything. To publish that release, manually run the
workflow from `main` and set the `dryRun` input to `false` (it defaults to `true`). If new commits have reached `main`,
review the latest dry-run result before publishing because the calculated version can change.

`feat:` creates a minor release; `fix:` and `perf:` create patch releases; and a breaking change (`feat!:` or
`feat(scope)!:`, or a `BREAKING CHANGE:` footer) creates a major release. Other commit types do not release a version unless
they include a breaking-change indicator.

When squash-merging a pull request, make sure its squash commit message retains the intended Conventional Commit type and
any breaking-change indicator.

The manual publish run calculates the version from the Git history, creates the corresponding `v<version>` tag, and
publishes the same version to npm, JSR, and GitHub Releases. Do not run `npm version` or create release tags manually.

Before the first manual release, configure npm Trusted Publishing for the `mdrobny/configate` repository and
`publish.yaml` workflow, with permission to run `npm publish`. Also [link the JSR package to this GitHub
repository](https://jsr.io/docs/publishing-packages#publishing-from-github-actions). Both registries use GitHub Actions
OIDC; no publish token is stored in the repository.

During a release, semantic-release updates `package.json`, `package-lock.json`, and `jsr.json`, commits those version
changes as `chore(release): <version> [skip ci]`, and tags that release commit. The `[skip ci]` marker and `chore` type
prevent the release commit from triggering a new release.

The workflow token must be permitted to push this commit to `main`. If `main` is protected and its branch rules block that
push, adjust those rules or configure an approved release app or token with the required access.
