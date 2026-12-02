---
title: Editable and Recursive Lists — Row Components, Stable Handlers, One Write per Change
impact: MEDIUM
impactDescription: Keeps typing in one item from re-rendering every item, and prevents lost edits with v-model lists
type: best-practice
tags: [vue3, performance, v-model, defineModel, v-for, slots, recursion, editor]
---

# Editable and Recursive Lists

Applies to lists the user edits in place: block editors, outlines, todo lists, form rows, trees. It also applies when an item can hold another copy of the same list, such as a toggle with child blocks.

## Split by reason to change

- **List owner** (`BlockEditor.vue`): holds the `v-model` list and every change to it (insert, remove, convert, move). It does not draw items.
- **Row component** (`EditorBlockRow.vue`): draws one item and keeps that item's UI state, such as its open menu, its "/" menu and its key handling. It reports what the user did as events. It never edits the list.
- **DOM workflow composables**: pointer and `dataTransfer` logic goes in `useDragAndDrop(list)`, and `FileReader` with validation goes in `useImageUpload(onLoad)`. The component keeps only the template bindings.
- **Menus**: keep a menu's open state in the component that shows it, such as the row or the add bar. Do not put it in a shared `useMenus()` composable. That would mean forwarding ids and callbacks for state that only one UI uses.

## Stable handlers: emit the item id, not the index

```vue
<!-- BAD: a new closure per row on every render, so every row re-renders -->
<Row v-for="(b, i) in blocks" :key="b.id" :block="b" @text="onText(i, $event)" />

<!-- GOOD: the same function every render; the row emits (id, text) -->
<Row v-for="(b, i) in blocks" :key="b.id" :block="b" :number="numbers[i]" @text="onText" />
```

- An inline handler that uses a `v-for` variable gets a new function on every render. Vue sees a changed prop and re-renders the row.
- The row emits `block.id`, and the owner finds the index with `findIndex`.
- Pass the row only primitives or unchanged objects (`number`, `dragging`, `drop: 'before' | 'after' | null`). Rows whose item did not change then skip re-rendering.

## Forwarding slots through rows

```vue
<Row ...>
  <template #embed="slotProps"><slot name="embed" v-bind="slotProps" /></template>
</Row>
```

- A slot that only forwards the parent's slot compiles as `_: 3 /* FORWARDED */` and stays as stable as the parent's slot.
- Check this with `compileScript(descriptor, { inlineTemplate: true })` from `@vue/compiler-sfc`. Seeing `_: 2 /* DYNAMIC */` means every row is forced to re-render.

## defineModel: write the whole new list once per change

When the parent binds `v-model`, writing `model.value` emits `update:modelValue`. The new value is not readable until the parent re-renders. Reading `model.value` right after a write gives the **old** list, and a second write built from it silently undoes the first.

```ts
// BAD: insert() builds on the stale list and drops the conversion
replaceAt(i, convert(b, "divider"));
insert(i + 1, newBlock("text"));

// GOOD: compute the full result, then write it once
const list = convert(b, "divider");
if (i === blocks.value.length - 1) list.push(newBlock("text"));
replaceAt(i, list);
```

For focus or follow-up actions, take what you need from the *old* list before writing, such as the neighbour to focus after a delete.

Do not mutate an item from the row (`props.block.text = …`) to save the array copy. That breaks props down and events up, and bypasses the `v-model` contract. One shallow copy per keystroke is cheap.

## Recursion

- The row renders the nested list component, and the list renders rows. The two files import each other. This works because each one uses the other only while rendering, never at the top level of the module.
- Pass shared dependencies with the same reference at every level, for example the `embeds` array. Use a typed `provide`/`inject` for document-wide actions, for example a `TOGGLE_ALL: InjectionKey<(open: boolean) => void>` provided by the root list only (`if (!inject(KEY, null)) provide(KEY, …)`).
- Use `v-show` to open and close nested content. Use `v-if` only for very large, rarely opened subtrees.
- A nested row must ignore key events that bubble up from deeper rows: `if (target.closest('.row') !== e.currentTarget) return`.
