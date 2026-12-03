# .WAFsExceptionsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createWafException**](WAFsExceptionsApi.md#createWafException) | **POST** /workspace/wafs/{waf_id}/exceptions | Create an Exception for a Web Application Firewall (WAF)
[**deleteWafException**](WAFsExceptionsApi.md#deleteWafException) | **DELETE** /workspace/wafs/{waf_id}/exceptions/{exception_id} | Delete an Exception from a Web Application Firewall (WAF)
[**listWafExceptions**](WAFsExceptionsApi.md#listWafExceptions) | **GET** /workspace/wafs/{waf_id}/exceptions | List Exceptions for a Web Application Firewall (WAF)
[**partialUpdateWafException**](WAFsExceptionsApi.md#partialUpdateWafException) | **PATCH** /workspace/wafs/{waf_id}/exceptions/{exception_id} | Partially update an Exception for a Web Application Firewall (WAF)
[**retrieveWafException**](WAFsExceptionsApi.md#retrieveWafException) | **GET** /workspace/wafs/{waf_id}/exceptions/{exception_id} | Retrieve details of an Exception from a Web Application Firewall (WAF)
[**updateWafException**](WAFsExceptionsApi.md#updateWafException) | **PUT** /workspace/wafs/{waf_id}/exceptions/{exception_id} | Update an Exception for a Web Application Firewall (WAF)


# **createWafException**
> WAFRuleResponse createWafException(wafId, wAFRuleRequest)

Create a new Exception for a specific WAF in your account.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createWafException(
  // wafId: A unique integer value identifying the WAF.
  1,
  // wAFRuleRequest
  {
    ruleId: null,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    path: "jUR,rZ#UM/?R,Fp^l6$ARj",
    conditions: [
      null,
    ],
    operator: null,
    active: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wAFRuleRequest** | **WAFRuleRequest**|  |
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF exception creation accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteWafException**
> DeleteAsyncResponse deleteWafException(exceptionId, wafId)

Remove a specific Exception from a WAF in your account.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteWafException(
  // exceptionId: A unique integer value identifying the WAF exception.
  1,
  // wafId: A unique integer value identifying the WAF.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **exceptionId** | [**number**] | A unique integer value identifying the WAF exception. | defaults to undefined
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
**202** | WAF exception deletion accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listWafExceptions**
> PaginatedWAFRuleList listWafExceptions(wafId, createdAtGte?, createdAtLte?, description?, fields?, id?, lastEditor?, lastModifiedGte?, lastModifiedLte?, ordering?, page?, pageSize?, path?, search?)

List all Exceptions associated with a specific WAF owned by your account.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listWafExceptions(
  // wafId: A unique integer value identifying the WAF.
  1,
  // createdAtGte: Filter by creation date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // createdAtLte: Filter by creation date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // description: Filter by description (case-insensitive, partial match). (optional)
  "description_example",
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
  // ordering: Which field to use when ordering the results. (optional)
  "ordering_example",
  // page: A page number within the paginated result set. (optional)
  1,
  // pageSize: A numeric value that indicates the number of items per page. (optional)
  1,
  // path: Filter by path (case-insensitive, partial match). (optional)
  "path_example",
  // search: A search term. (optional)
  "search_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined
 **createdAtGte** | [**Date**] | Filter by creation date (greater than or equal). | (optional) defaults to undefined
 **createdAtLte** | [**Date**] | Filter by creation date (less than or equal). | (optional) defaults to undefined
 **description** | [**string**] | Filter by description (case-insensitive, partial match). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **lastModifiedGte** | [**Date**] | Filter by last modified date (greater than or equal). | (optional) defaults to undefined
 **lastModifiedLte** | [**Date**] | Filter by last modified date (less than or equal). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **path** | [**string**] | Filter by path (case-insensitive, partial match). | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedWAFRuleList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of WAF rules retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateWafException**
> WAFRuleResponse partialUpdateWafException(exceptionId, wafId, patchedWAFRuleRequest?)

Update one or more fields of an existing exception for a WAF without affecting other fields.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateWafException(
  // exceptionId: A unique integer value identifying the WAF exception.
  1,
  // wafId: A unique integer value identifying the WAF.
  1,
  // patchedWAFRuleRequest (optional)
  {
    ruleId: null,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    path: "jUR,rZ#UM/?R,Fp^l6$ARj",
    conditions: [
      null,
    ],
    operator: null,
    active: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedWAFRuleRequest** | **PatchedWAFRuleRequest**|  |
 **exceptionId** | [**number**] | A unique integer value identifying the WAF exception. | defaults to undefined
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF exception partial update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveWafException**
> WAFRuleResponse retrieveWafException(exceptionId, wafId, fields?)

Retrieve details of a specific Exception from a WAF in your account.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveWafException(
  // exceptionId: A unique integer value identifying the WAF exception.
  1,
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
 **exceptionId** | [**number**] | A unique integer value identifying the WAF exception. | defaults to undefined
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**WAFRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | WAF rule details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateWafException**
> WAFRuleResponse updateWafException(exceptionId, wafId, wAFRuleRequest)

Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.

### Example


```typescript
import { createConfiguration, WAFsExceptionsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new WAFsExceptionsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateWafException(
  // exceptionId: A unique integer value identifying the WAF exception.
  1,
  // wafId: A unique integer value identifying the WAF.
  1,
  // wAFRuleRequest
  {
    ruleId: null,
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    path: "jUR,rZ#UM/?R,Fp^l6$ARj",
    conditions: [
      null,
    ],
    operator: null,
    active: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wAFRuleRequest** | **WAFRuleRequest**|  |
 **exceptionId** | [**number**] | A unique integer value identifying the WAF exception. | defaults to undefined
 **wafId** | [**number**] | A unique integer value identifying the WAF. | defaults to undefined


### Return type

**WAFRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | WAF exception update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


