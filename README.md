# custom-camera-stream

## Description
This Foxglove Studio extension displays a configurable MJPEG camera stream.
It adds a custom panel where users can set:

* Camera IP
* Camera Port
* Camera Path

The panel automatically updates the MJPEG stream URL and displays the camera feed.

## Settings
The panel exposes three editable settings:
| Setting       | Type   | Description                  |
| ------------- | ------ | ---------------------------- |
| `Camera IP`   | string | IP address of MJPEG camera   |
| `Camera Port` | number | HTTP port                    |
| `Camera Path` | string | URL path (ex: `/`, `/mjpeg`) |


## Info for extensions
 
[Foxglove](https://foxglove.dev) allows developers to create [extensions](https://docs.foxglove.dev/docs/visualization/extensions/introduction), or custom code that is loaded and executed inside the Foxglove application. This can be used to add custom panels. Extensions are authored in TypeScript using the `@foxglove/extension` SDK.

## Develop and Install Local

Extension development uses the `npm` package manager to install development dependencies and run build scripts.

To install extension dependencies, run `npm` from the root of the extension package.

```sh
npm install
```

To build and install the extension into your local Foxglove desktop app, run:

```sh
npm run local-install
```

Open the Foxglove desktop (or `ctrl-R` to refresh if it is already open). Your extension is installed and available within the app.

## Package

Extensions are packaged into `.foxe` files. These files contain the metadata (package.json) and the build code for the extension.

Before packaging, make sure to set `name`, `publisher`, `version`, and `description` fields in _package.json_. When ready to distribute the extension, run:

```sh
npm run package
```

This command will package the extension into a `.foxe` file in the local directory.

## Publish

You can publish the extension to the public registry or privately for your organization.

See documentation here: https://docs.foxglove.dev/docs/visualization/extensions/publish/#packaging-your-extension
