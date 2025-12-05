import { ExtensionContext } from "@foxglove/extension";
import { initExamplePanel } from "./ExamplePanel";

export function activate(context: ExtensionContext): void {
  context.registerPanel({
    name: "custom-camera-panel",
    initPanel: initExamplePanel,
  });
}