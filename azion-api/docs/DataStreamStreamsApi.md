# .DataStreamStreamsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDataStream**](DataStreamStreamsApi.md#createDataStream) | **POST** /workspace/stream/streams | Create a Data Stream
[**deleteDataStream**](DataStreamStreamsApi.md#deleteDataStream) | **DELETE** /workspace/stream/streams/{stream_id} | Delete a Data Stream
[**listDataStreams**](DataStreamStreamsApi.md#listDataStreams) | **GET** /workspace/stream/streams | List Data Streams
[**partialUpdateDataStream**](DataStreamStreamsApi.md#partialUpdateDataStream) | **PATCH** /workspace/stream/streams/{stream_id} | Partially update a Data Stream
[**retrieveDataStream**](DataStreamStreamsApi.md#retrieveDataStream) | **GET** /workspace/stream/streams/{stream_id} | Retrieve details of a Data Stream
[**updateDataStream**](DataStreamStreamsApi.md#updateDataStream) | **PUT** /workspace/stream/streams/{stream_id} | Update a Data Stream


# **createDataStream**
> DataStreamResponse createDataStream(dataStreamRequest)

Create a new Data Stream in your account.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createDataStream(
  // dataStreamRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    inputs: [
      null,
    ],
    transform: [
      null,
    ],
    outputs: [
      null,
    ],
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **dataStreamRequest** | **DataStreamRequest**|  |


### Return type

**DataStreamResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteDataStream**
> DeleteResponse deleteDataStream(streamId)

Delete a specific Data Stream in your account.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteDataStream(
  // streamId: A unique integer value identifying the data stream.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **streamId** | [**number**] | A unique integer value identifying the data stream. | defaults to undefined


### Return type

**DeleteResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ok |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listDataStreams**
> PaginatedDataStreamList listDataStreams(active?, createdGte?, createdLte?, dataSetId?, dataSource?, fields?, id?, lastEditor?, lastModifiedGte?, lastModifiedLte?, name?, ordering?, page?, pageSize?, search?)

List all Data Streams owned by your account.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listDataStreams(
  // active: Filter by active status. (optional)
  true,
  // createdGte: Filter by created date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // createdLte: Filter by created date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // dataSetId: Filter by data set id (accepts comma-separated values). (optional)
  1,
  // dataSource: Filter by data source (accepts comma-separated values). (optional)
  "data_source_example",
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
  // id: Filter by id (accepts comma-separated values). (optional)
  1,
  // lastEditor: Filter by last editor (case-insensitive, partial match). (optional)
  "last_editor_example",
  // lastModifiedGte: Filter by last modified date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // lastModifiedLte: Filter by last modified date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // name: Filter by name (case-insensitive, partial match). (optional)
  "name_example",
  // ordering: Which field to use when ordering the results. (optional)
  "ordering_example",
  // page: A page number within the paginated result set. (optional)
  1,
  // pageSize: A numeric value that indicates the number of items per page. (optional)
  1,
  // search: A search term. (optional)
  "search_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **active** | [**boolean**] | Filter by active status. | (optional) defaults to undefined
 **createdGte** | [**Date**] | Filter by created date (greater than or equal). | (optional) defaults to undefined
 **createdLte** | [**Date**] | Filter by created date (less than or equal). | (optional) defaults to undefined
 **dataSetId** | [**number**] | Filter by data set id (accepts comma-separated values). | (optional) defaults to undefined
 **dataSource** | [**string**] | Filter by data source (accepts comma-separated values). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **lastModifiedGte** | [**Date**] | Filter by last modified date (greater than or equal). | (optional) defaults to undefined
 **lastModifiedLte** | [**Date**] | Filter by last modified date (less than or equal). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedDataStreamList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ok |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateDataStream**
> DataStreamResponse partialUpdateDataStream(streamId, patchedDataStreamRequest?)

Update one or more fields of an existing Data Stream.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateDataStream(
  // streamId: A unique integer value identifying the data stream.
  1,
  // patchedDataStreamRequest (optional)
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    inputs: [
      null,
    ],
    transform: [
      null,
    ],
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedDataStreamRequest** | **PatchedDataStreamRequest**|  |
 **streamId** | [**number**] | A unique integer value identifying the data stream. | defaults to undefined


### Return type

**DataStreamResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ok |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveDataStream**
> DataStreamResponse retrieveDataStream(streamId, fields?)

Retrieve details from a specific Data Stream in your account.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveDataStream(
  // streamId: A unique integer value identifying the data stream.
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **streamId** | [**number**] | A unique integer value identifying the data stream. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**DataStreamResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ok |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateDataStream**
> DataStreamResponse updateDataStream(streamId, dataStreamRequest)

Update an existing Data Stream.

### Example


```typescript
import { createConfiguration, DataStreamStreamsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new DataStreamStreamsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateDataStream(
  // streamId: A unique integer value identifying the data stream.
  1,
  // dataStreamRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    inputs: [
      null,
    ],
    transform: [
      null,
    ],
    outputs: [
      null,
    ],
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **dataStreamRequest** | **DataStreamRequest**|  |
 **streamId** | [**number**] | A unique integer value identifying the data stream. | defaults to undefined


### Return type

**DataStreamResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ok |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


