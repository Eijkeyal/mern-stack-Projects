# Week 2 — State, Controlled Forms, Validation, CRUD

**Goal:** turn the static `professionals` array from Week 1 into a full CRUD app with a validated controlled form — all in React state, no backend.

**Scope note:** this is ~4–5 hours of material. It's split into two sessions below. The app runs and is demoable at the end of every single step, so you can cut anywhere if you run long.

---

## Step 0 — Recap (10 min)

Re-read `src/App.jsx` and `src/components/ProfessionalCard.jsx` together.

- Props flow parent → child, one direction only
- `.map()` returns an array of elements
- `key={index}` on `App.jsx:32` — say out loud: _"remember this line, we're going to break it on purpose later."_ Don't explain why yet.

> ⚠️ **Do NOT add `id` fields to the seed data yet.** The whole key-bug demo in Step 4 depends on them not existing. Ids get introduced in Step 4 as the _fix_, not up front.

**App works now:** unchanged from week 1.

---

## Step 1 — Event handling (20 min)

The prerequisite nobody teaches explicitly.

- `onClick={handleClick}` vs `onClick={handleClick()}` — the second one fires immediately on render. Demo the bug, let them see the console spam.
- Passing arguments: `onClick={() => handleDelete(id)}`. Explain _why_ you need the arrow wrapper.
- The event object: `e.target`, `e.target.value`.
- camelCase (`onClick`, not `onclick`).

**Exercise:** add a "Contact" button to `ProfessionalCard` that `console.log`s that professional's name.

**App works now:** cards have a button that logs to console.

---

## Step 2 — useState (30 min)

Start with the failure, not the API.

```jsx
let count = 0;
// button: onClick={() => { count++; console.log(count) }}
```

The console number climbs, the screen never changes. _That's_ the problem `useState` solves. Now introduce it.

- `const [count, setCount] = useState(0)` — array destructuring, naming convention
- **Rules of hooks:** top level of a component only. Never inside `if`, loops, or nested functions. Say this the moment `useState` appears.
- **State updates are async.** `setCount(count + 1); console.log(count)` logs the _old_ value. Show it, don't just mention it.
- Updater form: `setCount(prev => prev + 1)`. Demo why it matters — call `setCount(count + 1)` twice in one handler and watch it only increment by 1.

**Exercise:** a working counter component.

**App works now:** counter demo alongside the cards.

---

## Step 3 — Conditional rendering (25 min)

- Ternary: `{isOpen ? <Full /> : <Short />}`
- `&&`: `{error && <p>{error}</p>}`
- Early return: `if (!professional) return null`
- **The `0 &&` gotcha:** `{items.length && <List />}` renders a literal `0` when the array is empty. Use `items.length > 0 &&`. This will bite them in Step 5.

**Joint exercise (Step 2 + Step 3):** "Show more / Show less" on the card description.
`const [expanded, setExpanded] = useState(false)` inside `ProfessionalCard`, then render either the truncated or full description.

This is important beyond the lesson: **each card now owns local state**, which is what makes the Step 4 bug visible.

**App works now:** every card expands/collapses independently.

---

## Step 4 — Lifting state up, delete, and the key bug (35 min) ⭐

The centrepiece demo.

**4a.** Move the array into state in `App`:

```jsx
const [professionals, setProfessionals] = useState([...]);
```

Ask: why does this need to be in `App` and not in `ProfessionalCard`? → whoever owns the data owns the state. Introduce **lifting state up**.

**4b.** Add a Delete button. Pass a callback down as a prop:

```jsx
<ProfessionalCard professional={p} onDelete={() => handleDelete(index)} />
```

Write `handleDelete` with **`.filter()`, not `.splice()`**. Immutability rule: never mutate state, always produce a new array.

**4c. Break it.** Expand the _third_ card. Delete the _first_ one. The wrong card stays expanded — local state stuck to a position instead of a person.

**4d. Fix it.** Add `id` to each seed object, `key={professional.id}`, delete by id:

```jsx
setProfessionals((prev) => prev.filter((p) => p.id !== id));
```

**The lesson:** a key is React's answer to _"which item is this?"_ — identity, not position.

**App works now:** delete works correctly, expansion state follows the right card.

---

## Step 5 — Search + derived state (25 min)

First controlled input, and the most common architecture mistake in React.

- `const [query, setQuery] = useState("")` with `value={query} onChange={e => setQuery(e.target.value)}`
- Filter **during render** — no second state:

```jsx
const visible = professionals.filter((p) =>
  p.name.toLowerCase().includes(query.toLowerCase()),
);
```

- **Explicitly teach the anti-pattern:** `const [filtered, setFiltered] = useState([])`. Ask what happens when you delete a professional while a search is active → the filtered copy goes stale. **If you can calculate it from existing state, don't store it.**
- Empty state: `{visible.length === 0 && <p>No professionals found</p>}` — callback to the `0 &&` gotcha.

The `<h1>` already says "Search Professionals" (`App.jsx:28`), so this finally makes the page honest.

**App works now:** searchable, deletable list. **← natural end of session 1**

---

# Session 2

---

## Step 6 — Controlled form: Create (45 min)

**6a. One field first.** An input for `name` only.

- Type into an input with `value={name}` and no `onChange` → it's frozen. That's the "aha".
- The controlled loop: state → `value` → user types → `onChange` → `setState` → re-render. **React is the source of truth, not the DOM.**

**6b. Multiple fields, one state object.**

```jsx
const [form, setForm] = useState({ name: "", title: "", description: "" });

function handleChange(e) {
  setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
}
```

Two things to slow down on:

- `[e.target.name]` — computed property names. New JS syntax for most of them.
- `({ ... })` — the parens around the returned object literal in an arrow function.

**6c. Submitting.**

- `onSubmit` on the `<form>`, **not** `onClick` on the button
- `e.preventDefault()` — without it the page reloads and their state vanishes. Let it happen once.
- Append immutably, generate an id:

```jsx
setProfessionals((prev) => [...prev, { ...form, id: crypto.randomUUID() }]);
```

- Reset the form afterward.

**6d. Extract `ProfessionalForm` into its own component now.** It only owns `form` at this point, so the extraction is cheap. Teaches **callback props** (`onSubmit={handleAdd}`) — data down, events up. Do this _now_; after Step 7 it owns three pieces of state and moving it becomes a time-eating refactor.

**App works now:** full Create + Read + Delete.

---

## Step 7 — Validation (45 min)

**7a. Validation is plain JavaScript.** Write a pure function _outside_ the component:

```jsx
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (form.title.trim().length < 3)
    errors.title = "Title must be at least 3 characters";
  if (form.description.trim().length < 20)
    errors.description = "Please write at least 20 characters";
  return errors;
}
```

No React in it, no hooks, testable on its own. That framing matters.

**7b. Validate on submit.**

```jsx
const errors = validate(form);
if (Object.keys(errors).length > 0) {
  setErrors(errors);
  return;
}
```

Render with `{errors.name && <span className="error">{errors.name}</span>}`.

**7c. Then improve the UX: `touched`.** Errors screaming at you before you've typed anything is bad. Add a `touched` state object, set `touched[field] = true` on `onBlur`, and only show an error if `touched[field] && errors[field]`.

**7d. Add a regex rule** (email or phone) so they see validation beyond length checks.

_(Skip the "should the submit button be disabled" debate — tangent at this level. Keep it enabled and show errors on submit.)_

**App works now:** the form rejects bad input with per-field messages.

---

## Step 8 — Update / Edit (35 min)

The step that ties everything together — one form serving two modes.

- `const [editingId, setEditingId] = useState(null)`
- Edit button on each card:

```jsx
function handleEdit(p) {
  setEditingId(p.id);
  setForm(p);
}
```

> ⚠️ **Name the anti-pattern out loud.** Students will reach for `useEffect(() => setForm(found), [editingId])` to sync the form. Don't let them. **Set state in the event handler, not in an effect that mirrors other state.** If you don't say this explicitly, they will write the effect.

- Submit branches on mode:

```jsx
if (editingId) {
  setProfessionals((prev) =>
    prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)),
  );
} else {
  setProfessionals((prev) => [...prev, { ...form, id: crypto.randomUUID() }]);
}
```

`.map()` as the immutable _update_ tool — pair it with `.filter()` for delete and spread for create. That trio is the whole immutability toolkit.

- Conditional UI: button reads "Add Professional" vs "Save Changes"
- A Cancel button that clears `editingId` and resets the form

**App works now:** full CRUD.

---

## Step 9 — Consolidate (20 min)

- **React DevTools tour** — open the components panel, watch `professionals` / `form` / `errors` change live as you type. Massively underrated for debugging; most students have never opened it.
- Confirm before delete (`window.confirm` is fine here).
- Recap the mental model on the board: **state → render → event → setState → re-render.**

---

## Step 10 — Fetching the initial data (35 min)

Only the _initial load_ moves to the network. Create / update / delete stay in state exactly as built in Steps 6–8 — the API is read-only for now, so the one new concept is `useEffect`.

**10a. Delete the seed array.** This is the framing moment:

```jsx
const [professionals, setProfessionals] = useState([]); // was useState([ ...3 hardcoded objects ])
```

The list renders empty. Ask where the data should come from now.

**10b. Fetch on mount.**

```jsx
const API_URL = "http://localhost:4000/api/professionals";

useEffect(() => {
  async function loadProfessionals() {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProfessionals(data);
  }
  loadProfessionals();
}, []);
```

Walk through what actually happens: component renders with `[]` → effect runs _after_ the render → fetch resolves → `setProfessionals` → re-render with data. **Effects run after paint, not during render.**

**10c. Add the loading and error states.**

```jsx
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  async function loadProfessionals() {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      setProfessionals(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  loadProfessionals();
}, []);
```

Render all four outcomes — this is Step 3's conditional rendering doing real work:

```jsx
if (loading) return <p>Loading professionals…</p>;
if (error) return <p className="error">{error}</p>;
// then inside the list: visible.length === 0 && <p>No professionals found</p>
```

**10d. Make each one happen on purpose.** Don't describe these — trigger them live:

- **Loading** — throttle the network in DevTools so the spinner is visible for more than 16ms
- **Error** — stop the mock server, refresh
- **404** — point `API_URL` at `/api/professionalz`
- **Empty** — search for `zzz`

### The five gotchas, in the order they'll hit

1. **You can't make the `useEffect` callback itself `async`.** `useEffect(async () => ...)` returns a Promise where React expects a cleanup function. Hence the inner `loadProfessionals`.
2. **The dependency array.** `[]` = once on mount. Leave it off entirely and `setProfessionals` triggers a render, which reruns the effect, which fetches again — demo the infinite loop, it's a 10-second lesson they never forget.
3. **`res.ok` does not throw on 404.** `fetch` only rejects on network failure — a 404 or a 500 resolves normally and `res.json()` then blows up with a confusing parse error. Check `res.ok` manually. Every student gets caught by this.
4. **StrictMode double-invokes effects in dev.** `main.jsx:6` has StrictMode on, so the Network tab shows **two** requests. Pre-empt this _before_ you write the effect — otherwise ten minutes vanish into "did I write an infinite loop?". It's intentional, dev-only, and gone in production.
5. **The four data states:** loading / error / empty / success. Students write only the success path.

### Mock server setup

The class needs `http://localhost:4000/api/professionals` live before this step. `json-server` is the fastest option:

```bash
npx json-server db.json --port 4000 --routes routes.json
```

```jsonc
// db.json
{ "professionals": [ /* the 3 objects from Week 1, each with an "id" */ ] }

// routes.json  — maps /api/professionals → /professionals
{ "/api/*": "/$1" }
```

Two things to have ready: **CORS** (json-server allows it by default; a hand-rolled Express mock will not, and the error message won't say "CORS" clearly in the console), and a **fallback plan** if someone's port 4000 is occupied.

**Week 3 from here:** POST / PUT / DELETE so the CRUD from Steps 6–8 actually persists, custom hooks (`useFetch`), optimistic updates, debounced search (state + effect + cleanup in one feature), `react-hook-form` + `zod`, `useRef`, AbortController.

---

## Recurring student errors — keep these on a slide

| Symptom                                  | Cause                                                            |
| ---------------------------------------- | ---------------------------------------------------------------- |
| Screen doesn't update                    | Mutated state (`push`, `splice`, direct assignment)              |
| `console.log` shows the old value        | State updates are async                                          |
| Page reloads on submit, state wipes      | Missing `e.preventDefault()`                                     |
| Input won't accept typing                | `value` set with no `onChange`                                   |
| Handler fires on render                  | `onClick={fn()}` instead of `onClick={fn}`                       |
| A literal `0` on screen                  | `{arr.length && ...}`                                            |
| Wrong item updates/expands after delete  | `key={index}`                                                    |
| Stale filtered list                      | Derived data stored in state                                     |
| Infinite re-render loop                  | Missing dependency array on `useEffect`                          |
| Two network requests per load            | StrictMode double-invoke (dev only, intentional)                 |
| `Unexpected token '<'` from `res.json()` | Unchecked `res.ok` — server returned an HTML error page          |
| `.map is not a function` on first render | Rendering before the fetch resolves, or initial state isn't `[]` |
