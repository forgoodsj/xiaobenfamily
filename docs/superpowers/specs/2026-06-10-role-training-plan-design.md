# Role Training Plan Design

## Goal

Upgrade the H5 training plan from a single shared recommendation flow into a role-based family training space.

## Requirements

- Entering training first shows a welcome area and role cards.
- Roles are `大笨友`, `小笨宝`, `小笨妈`, and `小汤宝`.
- The selected role is remembered in browser storage.
- The training page must provide a switch-role action.
- Each role owns its own exercise list, recommendation pool, and workout records.
- Adding an exercise adds it to the currently selected role.
- `我的训练计划` means training record history for the selected role in this version.
- Future analysis can be added on top of the record history.

## Backend Shape

Keep the current JSON store but add `roleId` to exercises and workout records.

- `GET /api/roles`
- `GET /api/exercises?roleId=...`
- `POST /api/exercises` with `roleId`
- `PUT /api/exercises/:id` preserves or updates `roleId`
- `DELETE /api/exercises/:id`
- `GET /api/recommendation?roleId=...`
- `GET /api/workout-records?roleId=...`
- `POST /api/workout-records` with `roleId`

Legacy exercises and records without `roleId` migrate to `大笨友`.

## Frontend Shape

Training becomes a small in-page app:

- Role select view
- Recommendation view
- Add exercise view
- History view

The training card from the home page still opens the training module.
