/**
 * Marks a subtree as an interactive island.
 *
 * Everything on this page is pre-rendered to HTML. Only the components wrapped
 * here are hydrated on the client, one at a time and after the first paint
 * (see main.jsx) - the static sections never cost the main thread anything.
 *
 * `display: contents` keeps the wrapper out of the layout entirely, so adding
 * or removing an island cannot change the design.
 */
export default function Island({ name, children }) {
  return (
    <div data-island={name} style={{ display: 'contents' }}>
      {children}
    </div>
  )
}
