# .WAFsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cloneWaf**](WAFsApi.md#cloneWaf) | **POST** /workspace/wafs/{waf_id}/clone | Clone a Web Application Firewall (WAF)
[**createWaf**](WAFsApi.md#createWaf) | **POST** /workspace/wafs | Create a Web Application Firewall (WAF)
[**deleteWaf**](WAFsApi.md#deleteWaf) | **DELETE** /workspace/wafs/{waf_id} | Delete a Web Application Firewall (WAF)
[**listWafs**](WAFsApi.md#listWafs) | **GET** /workspace/wafs | List Web Application Firewalls (WAFs)
[**partialUpdateWaf**](WAFsApi.md#partialUpdateWaf) | **PATCH** /workspace/wafs/{waf_id} | Partially update a Web Application Firewall (WAF)
[**retrieveWaf**](WAFsApi.md#retrieveWaf) | **GET** /workspace/wafs/{waf_id} | Retrieve details from a Web Application Firewall (WAF)
[**updateWaf**](WAFsApi.md#updateWaf) | **PUT** /workspace/wafs/{waf_id} | Update a Web Application Firewall (WAF)


# **cloneWaf**
> WAFResponse cloneWaf(wafId, cloneWAFRequest)

Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.cloneWaf(
  // wafId: A unique integer value identifying the WAF.
  1,
  // cloneWAFRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **cloneWAFRequest** | **CloneWAFRequest**|  |
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF clone accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createWaf**
> WAFResponse createWaf(wAFRequest)

Create a new WAF for your account.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createWaf(
  // wAFRequest
  {
    active: true,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    engineSettings: {
      engineVersion: null,
      type: null,
      attributes: {
        rulesets: [
          1,
        ],
        thresholds: [
          {
            threat: "cross_site_scripting",
            sensitivity: null,
          },
        ],
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wAFRequest** | **WAFRequest**|  |


### Return type

**WAFResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF creation accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteWaf**
> DeleteAsyncResponse deleteWaf(wafId)

Delete a specific WAF in your account.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteWaf(
  // wafId: A unique integer value identifying the WAF.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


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
**202** | WAF deletion accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listWafs**
> PaginatedWAFList listWafs(fields?, id?, name?, ordering?, page?, pageSize?, search?)

List all WAFs owned by your account.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listWafs(
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
  // id: Filter by id (accepts comma-separated values). (optional)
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
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedWAFList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of WAFs retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateWaf**
> WAFResponse partialUpdateWaf(wafId, patchedWAFRequest?)

Update one or more fields of an existing WAF without affecting other fields.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateWaf(
  // wafId: A unique integer value identifying the WAF.
  1,
  // patchedWAFRequest (optional)
  {
    active: true,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    engineSettings: {
      engineVersion: null,
      type: null,
      attributes: {
        rulesets: [
          1,
        ],
        thresholds: [
          {
            threat: "cross_site_scripting",
            sensitivity: null,
          },
        ],
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedWAFRequest** | **PatchedWAFRequest**|  |
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF partial update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveWaf**
> WAFResponse retrieveWaf(wafId, fields?)

Retrieve details from a specific WAF in your account.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveWaf(
  // wafId: A unique integer value identifying the WAF.
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**WAFResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | WAF details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateWaf**
> WAFResponse updateWaf(wafId, wAFRequest)

Update an existing WAF. This replaces the entire WAF with the new data provided.

### Example


```typescript
import { createConfiguration, WAFsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateWaf(
  // wafId: A unique integer value identifying the WAF.
  1,
  // wAFRequest
  {
    active: true,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    engineSettings: {
      engineVersion: null,
      type: null,
      attributes: {
        rulesets: [
          1,
        ],
        thresholds: [
          {
            threat: "cross_site_scripting",
            sensitivity: null,
          },
        ],
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wAFRequest** | **WAFRequest**|  |
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


