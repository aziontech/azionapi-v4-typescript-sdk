# .FirewallsRulesEngineApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createFirewallRule**](FirewallsRulesEngineApi.md#createFirewallRule) | **POST** /workspace/firewalls/{firewall_id}/request_rules | Create an Firewall Rule
[**deleteFirewallRule**](FirewallsRulesEngineApi.md#deleteFirewallRule) | **DELETE** /workspace/firewalls/{firewall_id}/request_rules/{request_rule_id} | Delete an Firewall Rule
[**listFirewallRules**](FirewallsRulesEngineApi.md#listFirewallRules) | **GET** /workspace/firewalls/{firewall_id}/request_rules | List Firewall Rules
[**orderFirewallRules**](FirewallsRulesEngineApi.md#orderFirewallRules) | **PUT** /workspace/firewalls/{firewall_id}/request_rules/order | Ordering Firewall Rules
[**partialUpdateFirewallRule**](FirewallsRulesEngineApi.md#partialUpdateFirewallRule) | **PATCH** /workspace/firewalls/{firewall_id}/request_rules/{request_rule_id} | Partially update an Firewall Rule
[**retrieveFirewallRule**](FirewallsRulesEngineApi.md#retrieveFirewallRule) | **GET** /workspace/firewalls/{firewall_id}/request_rules/{request_rule_id} | Retrieve details of an Firewall Rule
[**updateFirewallRule**](FirewallsRulesEngineApi.md#updateFirewallRule) | **PUT** /workspace/firewalls/{firewall_id}/request_rules/{request_rule_id} | Update an Firewall Rule


# **createFirewallRule**
> FirewallRuleResponse createFirewallRule(request: FirewallsRulesEngineApiCreateFirewallRuleRequest)

Create a new Rule for a specific Firewall in your account.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiCreateFirewallRuleRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiCreateFirewallRuleRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
  
  firewallRuleRequest: {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(header_accept)",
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
};

const data = await apiInstance.createFirewallRule(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallRuleRequest** | **FirewallRuleRequest**|  |
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined


### Return type

**FirewallRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Firewall rule creation accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteFirewallRule**
> DeleteAsyncResponse deleteFirewallRule(request: FirewallsRulesEngineApiDeleteFirewallRuleRequest)

Delete a specific Rule in your account.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiDeleteFirewallRuleRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiDeleteFirewallRuleRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
    // A unique integer value identifying the request rule.
  requestRuleId: 1,
};

const data = await apiInstance.deleteFirewallRule(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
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
**202** | Firewall rule deletion accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listFirewallRules**
> PaginatedFirewallRuleList listFirewallRules(request: FirewallsRulesEngineApiListFirewallRulesRequest)

List all Rules for a specific Firewall owned by your account.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiListFirewallRulesRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiListFirewallRulesRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
    // Filter by description (case-insensitive, partial match). (optional)
  description: "description_example",
    // Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  fields: "fields_example",
    // Filter by id (accepts comma-separated values). (optional)
  id: 1,
    // Filter by last editor (case-insensitive, partial match). (optional)
  lastEditor: "last_editor_example",
    // Filter by last modified date (greater than or equal). (optional)
  lastModifiedGte: new Date('1970-01-01T00:00:00.00Z'),
    // Filter by last modified date (less than or equal). (optional)
  lastModifiedLte: new Date('1970-01-01T00:00:00.00Z'),
    // Filter by name (case-insensitive, partial match). (optional)
  name: "name_example",
    // Filter by order (greater than or equal). (optional)
  orderGte: 1,
    // Filter by order (less than or equal). (optional)
  orderLte: 1,
    // Which field to use when ordering the results. (optional)
  ordering: "ordering_example",
    // A page number within the paginated result set. (optional)
  page: 1,
    // A numeric value that indicates the number of items per page. (optional)
  pageSize: 1,
    // A search term. (optional)
  search: "search_example",
};

const data = await apiInstance.listFirewallRules(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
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

**PaginatedFirewallRuleList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of firewall rules retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **orderFirewallRules**
> PaginatedFirewallRuleList orderFirewallRules(request: FirewallsRulesEngineApiOrderFirewallRulesRequest)

Reorder all Rules for a specific Firewall owned by your account.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiOrderFirewallRulesRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiOrderFirewallRulesRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
  
  firewallRuleEngineOrderRequest: {
    order: [
      1,
    ],
  },
    // A search term. (optional)
  search: "search_example",
};

const data = await apiInstance.orderFirewallRules(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallRuleEngineOrderRequest** | **FirewallRuleEngineOrderRequest**|  |
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedFirewallRuleList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Firewall rules order update accepted and processing asynchronously. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateFirewallRule**
> FirewallRuleResponse partialUpdateFirewallRule(request: FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest)

Update one or more fields of an existing Firewall Rule without affecting other fields.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
    // A unique integer value identifying the request rule.
  requestRuleId: 1,
  
  patchedFirewallRuleRequest: {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(header_accept)",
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
};

const data = await apiInstance.partialUpdateFirewallRule(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedFirewallRuleRequest** | **PatchedFirewallRuleRequest**|  |
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined


### Return type

**FirewallRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Firewall rule partial update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveFirewallRule**
> FirewallRuleResponse retrieveFirewallRule(request: FirewallsRulesEngineApiRetrieveFirewallRuleRequest)

Retrieve details of a specific Rule in your account.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiRetrieveFirewallRuleRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiRetrieveFirewallRuleRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
    // A unique integer value identifying the request rule.
  requestRuleId: 1,
    // Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  fields: "fields_example",
};

const data = await apiInstance.retrieveFirewallRule(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**FirewallRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Firewall rule details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateFirewallRule**
> FirewallRuleResponse updateFirewallRule(request: FirewallsRulesEngineApiUpdateFirewallRuleRequest)

Update an existing Rule. This replaces the entire Rule with the new data provided.

### Example


```typescript
import { createConfiguration, FirewallsRulesEngineApi } from '@aziontech/azion-api-v4-sdk';
import type { FirewallsRulesEngineApiUpdateFirewallRuleRequest } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new FirewallsRulesEngineApi(configuration);

const request: FirewallsRulesEngineApiUpdateFirewallRuleRequest = {
    // A unique integer value identifying the firewall.
  firewallId: 1,
    // A unique integer value identifying the request rule.
  requestRuleId: 1,
  
  firewallRuleRequest: {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    active: true,
    criteria: [
      [
        {
          conditional: "if",
          variable: "$(header_accept)",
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
};

const data = await apiInstance.updateFirewallRule(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **firewallRuleRequest** | **FirewallRuleRequest**|  |
 **firewallId** | [**number**] | A unique integer value identifying the firewall. | defaults to undefined
 **requestRuleId** | [**number**] | A unique integer value identifying the request rule. | defaults to undefined


### Return type

**FirewallRuleResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Firewall rule update accepted and processing asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


