# .WorkloadsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**checkWorkloadDomainAvailability**](WorkloadsApi.md#checkWorkloadDomainAvailability) | **GET** /workspace/workloads/domains/availability | Check the availability of a Workload domain
[**createWorkload**](WorkloadsApi.md#createWorkload) | **POST** /workspace/workloads | Create an Workload
[**deleteWorkload**](WorkloadsApi.md#deleteWorkload) | **DELETE** /workspace/workloads/{workload_id} | Delete an Workload
[**listWorkloads**](WorkloadsApi.md#listWorkloads) | **GET** /workspace/workloads | List Workloads
[**partialUpdateWorkload**](WorkloadsApi.md#partialUpdateWorkload) | **PATCH** /workspace/workloads/{workload_id} | Partially update an Workload
[**retrieveWorkload**](WorkloadsApi.md#retrieveWorkload) | **GET** /workspace/workloads/{workload_id} | Retrieve details of an Workload
[**updateWorkload**](WorkloadsApi.md#updateWorkload) | **PUT** /workspace/workloads/{workload_id} | Update an Workload


# **checkWorkloadDomainAvailability**
> WorkloadDomainAvailabilityResponse checkWorkloadDomainAvailability(domain, fields?)

Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.checkWorkloadDomainAvailability(
  // domain: The domain to check, under the Azion workload suffix.
  "domain_example",
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domain** | [**string**] | The domain to check, under the Azion workload suffix. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**WorkloadDomainAvailabilityResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Domain availability checked successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createWorkload**
> WorkloadResponse createWorkload(workloadRequest)

Create a new Workload in your account.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createWorkload(
  // workloadRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    infrastructure: null,
    tls: null,
    protocols: null,
    mtls: null,
    domains: [
      "jUR,rZ#UM/?R,Fp^l6$ARj",
    ],
    workloadDomainAllowAccess: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workloadRequest** | **WorkloadRequest**|  |


### Return type

**WorkloadResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Workload creation accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteWorkload**
> DeleteAsyncResponse deleteWorkload(workloadId)

Delete a specific Workload in your account.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteWorkload(
  // workloadId: A unique integer value identifying the workload.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workloadId** | [**number**] | A unique integer value identifying the workload. | defaults to undefined


### Return type

**DeleteAsyncResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Workload deletion accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listWorkloads**
> PaginatedWorkloadList listWorkloads(active?, digitalCertificateId?, fields?, id?, infrastructure?, lastEditor?, lastModifiedGte?, lastModifiedLte?, mapName?, mtlsTrustedCaCertificateId?, name?, ordering?, page?, pageSize?, search?)

List all Workloads owned by your account.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listWorkloads(
  // active: Filter by active status. (optional)
  true,
  // digitalCertificateId: Filter by digital certificate id (accepts comma-separated values). (optional)
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
  // id: Filter by id (accepts comma-separated values). (optional)
  1,
  // infrastructure: Filter by infrastructure (accepts comma-separated values). (optional)
  "infrastructure_example",
  // lastEditor: Filter by last editor (case-insensitive, partial match). (optional)
  "last_editor_example",
  // lastModifiedGte: Filter by last modified date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // lastModifiedLte: Filter by last modified date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // mapName: Filter by map name (case-insensitive, partial match). (optional)
  "map_name_example",
  // mtlsTrustedCaCertificateId: Filter by mTLS trusted CA certificate id (accepts comma-separated values). (optional)
  1,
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
 **digitalCertificateId** | [**number**] | Filter by digital certificate id (accepts comma-separated values). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **infrastructure** | [**string**] | Filter by infrastructure (accepts comma-separated values). | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **lastModifiedGte** | [**Date**] | Filter by last modified date (greater than or equal). | (optional) defaults to undefined
 **lastModifiedLte** | [**Date**] | Filter by last modified date (less than or equal). | (optional) defaults to undefined
 **mapName** | [**string**] | Filter by map name (case-insensitive, partial match). | (optional) defaults to undefined
 **mtlsTrustedCaCertificateId** | [**number**] | Filter by mTLS trusted CA certificate id (accepts comma-separated values). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedWorkloadList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of workloads retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateWorkload**
> WorkloadResponse partialUpdateWorkload(workloadId, patchedWorkloadRequest?)

Update one or more fields of an existing Workload without affecting other fields.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateWorkload(
  // workloadId: A unique integer value identifying the workload.
  1,
  // patchedWorkloadRequest (optional)
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    infrastructure: null,
    tls: null,
    protocols: null,
    mtls: null,
    domains: [
      "jUR,rZ#UM/?R,Fp^l6$ARj",
    ],
    workloadDomainAllowAccess: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedWorkloadRequest** | **PatchedWorkloadRequest**|  |
 **workloadId** | [**number**] | A unique integer value identifying the workload. | defaults to undefined


### Return type

**WorkloadResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Workload partial update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveWorkload**
> WorkloadResponse retrieveWorkload(workloadId, fields?)

Retrieve details of a specific Workload in your account.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveWorkload(
  // workloadId: A unique integer value identifying the workload.
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workloadId** | [**number**] | A unique integer value identifying the workload. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**WorkloadResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Workload details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateWorkload**
> WorkloadResponse updateWorkload(workloadId, workloadRequest)

Update an existing Workload. This replaces the entire Workload with the new data provided.

### Example


```typescript
import { createConfiguration, WorkloadsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WorkloadsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateWorkload(
  // workloadId: A unique integer value identifying the workload.
  1,
  // workloadRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    infrastructure: null,
    tls: null,
    protocols: null,
    mtls: null,
    domains: [
      "jUR,rZ#UM/?R,Fp^l6$ARj",
    ],
    workloadDomainAllowAccess: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workloadRequest** | **WorkloadRequest**|  |
 **workloadId** | [**number**] | A unique integer value identifying the workload. | defaults to undefined


### Return type

**WorkloadResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Workload update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


