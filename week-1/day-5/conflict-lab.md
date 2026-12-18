# Merge Conflict Simulation Lab

- **Branching Strategy:** Trunk-based feature branches (`feature/week-1-day-*`) into `main`.
- **Conflict Target Line:** `Release Mode: rebase-then-pr` (resolved cleanly by keeping the rebase-then-PR workflow while documenting the competing `squash-and-merge` edit from `sim/conflict-branch`)
- **Resolution Status:** Resolved (`CONFLICT (content)` in `week-1/day-5/conflict-lab.md` fixed, staged with `git add`, and committed)

## Conflict Resolution Summary
1. `sim/conflict-branch` and `feature/week-1-day-5` edited the same lines in `week-1/day-5/conflict-lab.md`.
2. Running `git merge sim/conflict-branch` triggered `CONFLICT (content): Merge conflict in week-1/day-5/conflict-lab.md`.
3. Removed `<<<<<<< HEAD`, `=======`, and `>>>>>>> sim/conflict-branch` markers, retained the unified workflow specification, staged with `git add`, committed the merge resolution, and squashed the branch into one clean commit with `git rebase -i main`.
