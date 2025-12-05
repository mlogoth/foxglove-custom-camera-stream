import { PanelExtensionContext } from "@foxglove/extension";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";

type Props = { context: PanelExtensionContext };

function CameraPanel({ context }: Props) {
  const [cameraIp, setCameraIp] = useState("10.8.1.18");
  const [cameraPort, setCameraPort] = useState(8082);
  const [cameraPath, setCameraPath] = useState("/");

  // Build settings tree correctly using "fields"
  useEffect(() => {
    const settingsTree = {
      nodes: {
        camera: {
          label: "Camera Settings",
          fields: {
            ip: {
              label: "Camera IP",
              input: "string",
              value: cameraIp,
            },
            port: {
              label: "Camera Port",
              input: "number",
              value: cameraPort,
            },
            path: {
              label: "Camera Path",
              input: "string",
              value: cameraPath,
            },
          },
        },
      },

      actionHandler: (action: any) => {
        if (action.action !== "update") return;

        // Path is ["camera", "ip"] or ["camera", "port"] etc
        const key = action.payload.path[1];
        const value = action.payload.value;

        switch (key) {
          case "ip":
            setCameraIp(String(value));
            break;
          case "port":
            setCameraPort(Number(value));
            break;
          case "path":
            setCameraPath(String(value));
            break;
        }
      },
    };

    context.updatePanelSettingsEditor(settingsTree as any);
  }, [cameraIp, cameraPort, cameraPath, context]);

  const streamUrl = `http://${cameraIp}:${cameraPort}${cameraPath}`;

  return (
    <div style={{ width: "100%", height: "100%", background: "#000" }}>
      <img
        src={streamUrl}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
        alt="Camera stream"
      />
    </div>
  );
}

export function initExamplePanel(context: PanelExtensionContext): () => void {
  const root = createRoot(context.panelElement);
  root.render(<CameraPanel context={context} />);
  return () => root.unmount();
}
