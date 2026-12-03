# .SQLDatabaseApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDatabase**](SQLDatabaseApi.md#createDatabase) | **POST** /workspace/sql/databases | Create a database
[**deleteDatabase**](SQLDatabaseApi.md#deleteDatabase) | **DELETE** /workspace/sql/databases/{database_id} | Delete a database
[**executeQuery**](SQLDatabaseApi.md#executeQuery) | **POST** /workspace/sql/databases/{database_id}/query | Execute a query into a database
[**listDatabases**](SQLDatabaseApi.md#listDatabases) | **GET** /workspace/sql/databases | List databases
[**retrieveDatabase**](SQLDatabaseApi.md#retrieveDatabase) | **GET** /workspace/sql/databases/{database_id} | Retrieve details from a database


# **createDatabase**
> DatabaseDetailResponse createDatabase(databaseRequest)

Create a new database for your account.

### Example


```typescript
import { createConfiguration, SQLDatabaseApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new SQLDatabaseApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createDatabase(
  // databaseRequest
  {
    name: "GqWzyBAw2Zu",
    active: true,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **databaseRequest** | **DatabaseRequest**|  |


### Return type

**DatabaseDetailResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Database created successfully. |  -  |
**202** | Database creation request accepted and is being processed asynchronously. |  -  |
**422** | Unprocessable Entity |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteDatabase**
> DeleteResponse deleteDatabase(databaseId)

Schedule the deletion of a specific database in your account.

### Example


```typescript
import { createConfiguration, SQLDatabaseApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new SQLDatabaseApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteDatabase(
  // databaseId: A unique integer value identifying this database.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **databaseId** | [**number**] | A unique integer value identifying this database. | defaults to undefined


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
**200** | Database deleted successfully. |  -  |
**202** | Database deletion request accepted and is being processed asynchronously. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **executeQuery**
> SQLResultResponse executeQuery(databaseId, sQLStatementsRequest)

Execute a query into a database for your account.

### Example


```typescript
import { createConfiguration, SQLDatabaseApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new SQLDatabaseApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.executeQuery(
  // databaseId: A unique integer value identifying this database.
  1,
  // sQLStatementsRequest
  {
    statements: [
      "statements_example",
    ],
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sQLStatementsRequest** | **SQLStatementsRequest**|  |
 **databaseId** | [**number**] | A unique integer value identifying this database. | defaults to undefined


### Return type

**SQLResultResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | SQL query executed successfully. |  -  |
**202** | SQL query execution request accepted and is being processed asynchronously. |  -  |
**422** | Unprocessable Entity |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listDatabases**
> PaginatedDatabaseDetailList listDatabases(active?, createdAtGte?, createdAtLte?, fields?, id?, lastEditor?, name?, ordering?, page?, pageSize?, search?, status?, updatedAtGte?, updatedAtLte?)

List all databases owned by your account.

### Example


```typescript
import { createConfiguration, SQLDatabaseApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new SQLDatabaseApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listDatabases(
  // active: Filter by active status. (optional)
  true,
  // createdAtGte: Filter by created_at (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // createdAtLte: Filter by created_at (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
  // id: Filter by id (accepts comma-separated values). (optional)
  1,
  // lastEditor: Filter by last editor (case-insensitive, partial match). (optional)
  "last_editor_example",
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
  // status: Filter by status (accepts comma-separated values). (optional)
  "status_example",
  // updatedAtGte: Filter by updated_at (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // updatedAtLte: Filter by updated_at (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **active** | [**boolean**] | Filter by active status. | (optional) defaults to undefined
 **createdAtGte** | [**Date**] | Filter by created_at (greater than or equal). | (optional) defaults to undefined
 **createdAtLte** | [**Date**] | Filter by created_at (less than or equal). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined
 **status** | [**string**] | Filter by status (accepts comma-separated values). | (optional) defaults to undefined
 **updatedAtGte** | [**Date**] | Filter by updated_at (greater than or equal). | (optional) defaults to undefined
 **updatedAtLte** | [**Date**] | Filter by updated_at (less than or equal). | (optional) defaults to undefined


### Return type

**PaginatedDatabaseDetailList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of databases retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveDatabase**
> DatabaseDetailResponse retrieveDatabase(databaseId, fields?)

Retrieve details from a specific database in your account.

### Example


```typescript
import { createConfiguration, SQLDatabaseApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new SQLDatabaseApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveDatabase(
  // databaseId: A unique integer value identifying this database.
  1,
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **databaseId** | [**number**] | A unique integer value identifying this database. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**DatabaseDetailResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Database details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


