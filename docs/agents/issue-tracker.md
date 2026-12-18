# GitHub Issues

Publish issues and specs to `barnabyg/empire`. Prefer the connected GitHub app.
Before creating an issue with `gh`, verify the target with `gh repo view --json nameWithOwner`.

- Create issues with `gh issue create --title "..." --body "..."`.
- Fetch tickets with `gh issue view <number> --json number,title,body,labels,comments`.
- List open issues with `gh issue list --state open`. Filter with `--label`.
- Change labels with `gh issue edit <number> --add-label` or `--remove-label` followed by the label name.
- Use GitHub sub-issues and dependencies. If unavailable, use `Part of #<parent>` and `Blocked by: #<number>` in the issue body.
- Start work once all blockers are closed.
- Post the resolution with `gh issue comment` before using `gh issue close`.

**PRs as a request surface: no.**
