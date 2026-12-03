# .ApplicationsRequestRulesApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createApplicationRequestRule**](ApplicationsRequestRulesApi.md#createApplicationRequestRule) | **POST** /workspace/applications/{application_id}/request_rules | Create an Application Request Rule
[**deleteApplicationRequestRule**](ApplicationsRequestRulesApi.md#deleteApplicationRequestRule) | **DELETE** /workspace/applications/{application_id}/request_rules/{request_rule_id} | Delete an Application Request Rule
[**listApplicationRequestRules**](ApplicationsRequestRulesApi.md#listApplicationRequestRules) | **GET** /workspace/applications/{application_id}/request_rules | List Application Request Rules
[**partialUpdateApplicationRequestRule**](ApplicationsRequestRulesApi.md#partialUpdateApplicationRequestRule) | **PATCH** /workspace/applications/{application_id}/request_rules/{request_rule_id} | Partially update an Application Request Rule
[**retrieveApplicationRequestRule**](ApplicationsRequestRulesApi.md#retrieveApplicationRequestRule) | **GET** /workspace/applications/{application_id}/request_rules/{request_rule_id} | Retrieve details of an Application Request Rule
[**updateApplicationRequestRule**](ApplicationsRequestRulesApi.md#updateApplicationRequestRule) | **PUT** /workspace/applications/{application_id}/request_rules/{request_rule_id} | Update an Application Request Rule
[**updateApplicationRequestRulesOrder**](ApplicationsRequestRulesApi.md#updateApplicationRequestRulesOrder) | **PUT** /workspace/applications/{application_id}/request_rules/order | Ordering Application Request Rules


# **createApplicationRequestRule**
> RequestPhaseRuleResponse createApplicationRequestRule(applicationId, requestPhaseRuleRequest)

Create a new Rule for a specific Application in your account.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createApplicationRequestRule(
  // applicationId: A unique integer value identifying the application.
  1,
  // requestPhaseRuleRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(arg_<name>)",
          operator: "does_not_exist",
          argument: null,
        },
      ],
    ],
    behaviors: [
      null,
    ],
    description: "jUR,rZ#UM/?R,Fp^l6$ARj",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **requestPhaseRuleRequest** | **RequestPhaseRuleRequest**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined


### Return type

**RequestPhaseRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Application request rule creation accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteApplicationRequestRule**
> DeleteAsyncResponse deleteApplicationRequestRule(applicationId, requestRuleId)

Delete a specific Rule in your account.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteApplicationRequestRule(
  // applicationId: A unique integer value identifying the application.
  1,
  // requestRuleId: A unique integer value identifying the request rule.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined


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
**202** | Application request rule deletion accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listApplicationRequestRules**
> PaginatedRequestPhaseRuleList listApplicationRequestRules(applicationId, description?, fields?, id?, lastEditor?, lastModifiedGte?, lastModifiedLte?, name?, orderGte?, orderLte?, ordering?, page?, pageSize?, search?)

List all Rules for a specific Application owned by your account.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listApplicationRequestRules(
  // applicationId: A unique integer value identifying the application.
  1,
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
  // name: Filter by name (case-insensitive, partial match). (optional)
  "name_example",
  // orderGte: Filter by order (greater than or equal). (optional)
  1,
  // orderLte: Filter by order (less than or equal). (optional)
  1,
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
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **description** | [**string**] | Filter by description (case-insensitive, partial match). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **lastModifiedGte** | [**Date**] | Filter by last modified date (greater than or equal). | (optional) defaults to undefined
 **lastModifiedLte** | [**Date**] | Filter by last modified date (less than or equal). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **orderGte** | [**number**] | Filter by order (greater than or equal). | (optional) defaults to undefined
 **orderLte** | [**number**] | Filter by order (less than or equal). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedRequestPhaseRuleList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of application request rules retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateApplicationRequestRule**
> RequestPhaseRuleResponse partialUpdateApplicationRequestRule(applicationId, requestRuleId, patchedRequestPhaseRule?)

Update one or more fields of an existing Application Rule  without affecting other fields.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateApplicationRequestRule(
  // applicationId: A unique integer value identifying the application.
  1,
  // requestRuleId: A unique integer value identifying the request rule.
  1,
  // patchedRequestPhaseRule (optional)
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(arg_<name>)",
          operator: "does_not_exist",
          argument: null,
        },
      ],
    ],
    behaviors: [
      null,
    ],
    description: "jUR,rZ#UM/?R,Fp^l6$ARj",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedRequestPhaseRule** | **PatchedRequestPhaseRule**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined


### Return type

**RequestPhaseRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Application request rule partial update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveApplicationRequestRule**
> ResponsePhaseRuleResponse retrieveApplicationRequestRule(applicationId, requestRuleId, fields?)

Retrieve details of a specific Rule in your account.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveApplicationRequestRule(
  // applicationId: A unique integer value identifying the application.
  1,
  // requestRuleId: A unique integer value identifying the request rule.
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**ResponsePhaseRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Application request rule details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateApplicationRequestRule**
> RequestPhaseRuleResponse updateApplicationRequestRule(applicationId, requestRuleId, requestPhaseRuleRequest)

Update an existing Rule. This replaces the entire Rule with the new data provided.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateApplicationRequestRule(
  // applicationId: A unique integer value identifying the application.
  1,
  // requestRuleId: A unique integer value identifying the request rule.
  1,
  // requestPhaseRuleRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(arg_<name>)",
          operator: "does_not_exist",
          argument: null,
        },
      ],
    ],
    behaviors: [
      null,
    ],
    description: "jUR,rZ#UM/?R,Fp^l6$ARj",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **requestPhaseRuleRequest** | **RequestPhaseRuleRequest**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined


### Return type

**RequestPhaseRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Application request rule update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateApplicationRequestRulesOrder**
> PaginatedRequestPhaseRuleList updateApplicationRequestRulesOrder(applicationId, applicationRequestPhaseRuleEngineOrder, search?)

Reorder all Rules for a specific Application owned by your account.

### Example


```typescript
import { createConfiguration, ApplicationsRequestRulesApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsRequestRulesApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateApplicationRequestRulesOrder(
  // applicationId: A unique integer value identifying the application.
  1,
  // applicationRequestPhaseRuleEngineOrder
  {
    order: [
      1,
    ],
  },
  // search: A search term. (optional)
  "search_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **applicationRequestPhaseRuleEngineOrder** | **ApplicationRequestPhaseRuleEngineOrder**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedRequestPhaseRuleList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Application request rules order update accepted and processing asynchronously. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


