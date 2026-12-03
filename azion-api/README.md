# @aziontech/azion-api-v4-sdk

TypeScript client for the [Azion API v4](https://api.azion.com/), generated from its
[OpenAPI](https://www.openapis.org/) specification. It uses the Fetch API and ships its own
type declarations.

## Installation

```sh
npm install @aziontech/azion-api-v4-sdk
```

## Usage

Create a configuration with your personal token and pass it to the API classes. There is one
class per group of endpoints, such as `ApplicationsApi`, `FunctionsApi` or `WAFsApi`.

```ts
import { createConfiguration, ApplicationsApi } from "@aziontech/azion-api-v4-sdk";

const config = createConfiguration({
  authMethods: {
    TokenAuth: `Token ${process.env.AZION_TOKEN}`,
  },
});

const applications = new ApplicationsApi(config);
const page = await applications.listApplications();
```

### Parameters

Each method takes a single object with its parameters, all named, so you only write the ones you
need. For example, to filter the applications by a search term:

```ts
const page = await applications.listApplications({
  search: "my-application",
  pageSize: 50,
});
```

The type of that object is exported as `<Class><Method>Request`, for example
`ApplicationsApiListApplicationsRequest`.

### Base URL

Requests go to the first server declared in the OpenAPI specification (`server1`, exported by
the package). To use a different one, pass a `baseServer`:

```ts
import { createConfiguration, ServerConfiguration } from "@aziontech/azion-api-v4-sdk";

const config = createConfiguration({
  baseServer: new ServerConfiguration("https://api.azion.com/v4", {}),
  authMethods: {
    TokenAuth: `Token ${process.env.AZION_TOKEN}`,
  },
});
```

## Available APIs and models

Every API class, method and model is documented in the
[`docs/` folder](https://github.com/aziontech/azionapi-v4-typescript-sdk/tree/main/azion-api/docs)
of the repository, one page per class.

## Releases

Each version is listed, with the APIs and models it adds, changes or removes, in the
[GitHub Releases](https://github.com/aziontech/azionapi-v4-typescript-sdk/releases).

## Contributing

This package is generated. Do not edit the code by hand: see the
[repository](https://github.com/aziontech/azionapi-v4-typescript-sdk) for how the SDK is
generated and released.

## License

MIT
