// Register each published homepage here. All versions use this same list.
const versions = [
  { label: "UI稿", directory: "./" },
  { label: "wrx3.1", directory: "./wrx3.1/" },
  { label: "原型稿", directory: "./prototype/" },
  { label: "S1", directory: "./v2/" },
  { label: "T1", directory: "./t1/" },
  { label: "wrx-1", directory: "./s1-wrx/" },
].map(({ label, directory }) => ({
  label,
  home: new URL(directory, import.meta.url).href,
}));

function currentVersion() {
  const home = new URL("./", window.location.href).href;
  return versions.find(version => version.home === home);
}

function switchVersion(event, current) {
  const select = event.currentTarget;
  const target = select.value;
  // Preserve the original selection when the browser restores this page with Back.
  select.value = current.home;
  if (target !== current.home) window.location.assign(target);
}

export function mountVersionPicker(select) {
  const current = currentVersion();
  if (!current) return;

  select.replaceChildren(...versions.map(({ label, home }) => new Option(label, home)));
  select.value = current.home;
  select.addEventListener("change", event => switchVersion(event, current));
}

export function renderVersionPicker(jsx) {
  const current = currentVersion();
  if (!current) return null;

  return jsx.jsxs("label", {
    className: "preview-version-picker",
    children: [
      jsx.jsx("span", { "aria-hidden": true, children: "版本" }),
      jsx.jsx("select", {
        "aria-label": "切换原型版本",
        value: current.home,
        onChange: event => switchVersion(event, current),
        children: versions.map(({ label, home }) => jsx.jsx("option", { value: home, children: label }, home)),
      }),
    ],
  });
}
