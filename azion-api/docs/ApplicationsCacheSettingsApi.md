# .ApplicationsCacheSettingsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createCacheSetting**](ApplicationsCacheSettingsApi.md#createCacheSetting) | **POST** /workspace/applications/{application_id}/cache_settings | Create an Applications Cache Setting
[**deleteCacheSetting**](ApplicationsCacheSettingsApi.md#deleteCacheSetting) | **DELETE** /workspace/applications/{application_id}/cache_settings/{cache_setting_id} | Delete an Applications Cache Setting
[**listCacheSettings**](ApplicationsCacheSettingsApi.md#listCacheSettings) | **GET** /workspace/applications/{application_id}/cache_settings | List all Applications Cache Settings
[**partialUpdateCacheSetting**](ApplicationsCacheSettingsApi.md#partialUpdateCacheSetting) | **PATCH** /workspace/applications/{application_id}/cache_settings/{cache_setting_id} | Partially update an Applications Cache Setting
[**retrieveCacheSetting**](ApplicationsCacheSettingsApi.md#retrieveCacheSetting) | **GET** /workspace/applications/{application_id}/cache_settings/{cache_setting_id} | Retrieve details of an Applications Cache Setting
[**updateCacheSetting**](ApplicationsCacheSettingsApi.md#updateCacheSetting) | **PUT** /workspace/applications/{application_id}/cache_settings/{cache_setting_id} | Update an Applications Cache Setting


# **createCacheSetting**
> CacheSettingResponse createCacheSetting(applicationId, cacheSettingRequest)

Create a new Cache Setting in your account.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createCacheSetting(
  // applicationId: A unique integer value identifying the application.
  1,
  // cacheSettingRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    browserCache: {
      behavior: null,
      maxAge: 0,
    },
    modules: {
      cache: {
        behavior: null,
        maxAge: 60,
        staleCache: {
          enabled: false,
        },
        largeFileCache: {
          enabled: false,
          offset: 1024,
        },
        tieredCache: ,
      },
      applicationAccelerator: {
        cacheVaryByMethod: [
          "options",
        ],
        cacheVaryByQuerystring: {
          behavior: null,
          fields: [],
          sortEnabled: false,
        },
        cacheVaryByCookies: {
          behavior: null,
          cookieNames: [],
        },
        cacheVaryByDevices: {
          behavior: null,
          deviceGroup: [
            1,
          ],
        },
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **cacheSettingRequest** | **CacheSettingRequest**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined


### Return type

**CacheSettingResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Cache setting created successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteCacheSetting**
> DeleteResponse deleteCacheSetting(applicationId, cacheSettingId)

Delete a specific Cache Setting in your account.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteCacheSetting(
  // applicationId: A unique integer value identifying the application.
  1,
  // cacheSettingId: A unique integer value identifying the cache setting.
  1,
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **cacheSettingId** | [**number**] | A unique integer value identifying the cache setting. | defaults to undefined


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
**200** | Cache setting deleted successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listCacheSettings**
> PaginatedCacheSettingList listCacheSettings(applicationId, fields?, id?, name?, ordering?, page?, pageSize?, search?)

List all Cache Settings owned by your account.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listCacheSettings(
  // applicationId: A unique integer value identifying the application.
  1,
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
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **id** | [**number**] | Filter by id (accepts comma-separated values). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined


### Return type

**PaginatedCacheSettingList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of cache settings retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **partialUpdateCacheSetting**
> CacheSettingResponse partialUpdateCacheSetting(applicationId, cacheSettingId, patchedCacheSettingRequest?)

Update one or more fields of an existing Cache Setting without affecting other fields.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.partialUpdateCacheSetting(
  // applicationId: A unique integer value identifying the application.
  1,
  // cacheSettingId: A unique integer value identifying the cache setting.
  1,
  // patchedCacheSettingRequest (optional)
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    browserCache: {
      behavior: null,
      maxAge: 0,
    },
    modules: {
      cache: {
        behavior: null,
        maxAge: 60,
        staleCache: {
          enabled: false,
        },
        largeFileCache: {
          enabled: false,
          offset: 1024,
        },
        tieredCache: ,
      },
      applicationAccelerator: {
        cacheVaryByMethod: [
          "options",
        ],
        cacheVaryByQuerystring: {
          behavior: null,
          fields: [],
          sortEnabled: false,
        },
        cacheVaryByCookies: {
          behavior: null,
          cookieNames: [],
        },
        cacheVaryByDevices: {
          behavior: null,
          deviceGroup: [
            1,
          ],
        },
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedCacheSettingRequest** | **PatchedCacheSettingRequest**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **cacheSettingId** | [**number**] | A unique integer value identifying the cache setting. | defaults to undefined


### Return type

**CacheSettingResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cache setting partially updated successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveCacheSetting**
> CacheSettingResponse retrieveCacheSetting(applicationId, cacheSettingId, fields?)

Retrieve details of a specific Cache Setting in your account.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveCacheSetting(
  // applicationId: A unique integer value identifying the application.
  1,
  // cacheSettingId: A unique integer value identifying the cache setting.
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
 **cacheSettingId** | [**number**] | A unique integer value identifying the cache setting. | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**CacheSettingResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cache setting details retrieved successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateCacheSetting**
> CacheSettingResponse updateCacheSetting(applicationId, cacheSettingId, cacheSettingRequest)

Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.

### Example


```typescript
import { createConfiguration, ApplicationsCacheSettingsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new ApplicationsCacheSettingsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateCacheSetting(
  // applicationId: A unique integer value identifying the application.
  1,
  // cacheSettingId: A unique integer value identifying the cache setting.
  1,
  // cacheSettingRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARj",
    browserCache: {
      behavior: null,
      maxAge: 0,
    },
    modules: {
      cache: {
        behavior: null,
        maxAge: 60,
        staleCache: {
          enabled: false,
        },
        largeFileCache: {
          enabled: false,
          offset: 1024,
        },
        tieredCache: ,
      },
      applicationAccelerator: {
        cacheVaryByMethod: [
          "options",
        ],
        cacheVaryByQuerystring: {
          behavior: null,
          fields: [],
          sortEnabled: false,
        },
        cacheVaryByCookies: {
          behavior: null,
          cookieNames: [],
        },
        cacheVaryByDevices: {
          behavior: null,
          deviceGroup: [
            1,
          ],
        },
      },
    },
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **cacheSettingRequest** | **CacheSettingRequest**|  |
 **applicationId** | [**number**] | A unique integer value identifying the application. | defaults to undefined
 **cacheSettingId** | [**number**] | A unique integer value identifying the cache setting. | defaults to undefined


### Return type

**CacheSettingResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cache setting updated successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


