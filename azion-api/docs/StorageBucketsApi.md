# .StorageBucketsApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createBucket**](StorageBucketsApi.md#createBucket) | **POST** /workspace/storage/buckets | Create a new bucket
[**deleteBucket**](StorageBucketsApi.md#deleteBucket) | **DELETE** /workspace/storage/buckets/{bucket_name} | Delete a bucket
[**listBuckets**](StorageBucketsApi.md#listBuckets) | **GET** /workspace/storage/buckets | List buckets
[**retrieveBucket**](StorageBucketsApi.md#retrieveBucket) | **GET** /workspace/storage/buckets/{bucket_name} | Retrieve a bucket
[**updateBucket**](StorageBucketsApi.md#updateBucket) | **PATCH** /workspace/storage/buckets/{bucket_name} | Update bucket info


# **createBucket**
> BucketCreateResponse createBucket(bucketCreateRequest)

Create a new bucket.

### Example


```typescript
import { createConfiguration, StorageBucketsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new StorageBucketsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.createBucket(
  // bucketCreateRequest
  {
    name: "jUR,rZ#UM/?R,Fp^l6$ARjbhJk C>i H'qT\{<?'es",
    workloadsAccess: "read_only",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucketCreateRequest** | **BucketCreateRequest**|  |


### Return type

**BucketCreateResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Bucket created successfully. |  -  |
**202** | Bucket creation request accepted and is being processed. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteBucket**
> DeleteResponse deleteBucket(bucketName)

Delete a specific bucket.

### Example


```typescript
import { createConfiguration, StorageBucketsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new StorageBucketsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.deleteBucket(
  // bucketName: The name of the bucket
  "jUR,rZ#UM/?R,Fp^l6$ARj",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucketName** | [**string**] | The name of the bucket | defaults to undefined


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
**200** | Bucket deleted successfully. |  -  |
**202** | Bucket deletion request accepted and is being processed. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listBuckets**
> PaginatedBucketList listBuckets(bucket?, created?, createdGte?, createdLte?, description?, fields?, lastEditor?, lastModified?, lastModifiedGte?, lastModifiedLte?, name?, ordering?, page?, pageSize?, search?, status?, workloadsAccess?)

List all buckets.

### Example


```typescript
import { createConfiguration, StorageBucketsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new StorageBucketsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.listBuckets(
  // bucket: Filter by bucket (exact match). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // created: Filter by creation date (exact match). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // createdGte: Filter by creation date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // createdLte: Filter by creation date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // description: Filter by description (case-insensitive, partial match). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
  // lastEditor: Filter by last editor (case-insensitive, partial match). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // lastModified: Filter by last modified date (exact match). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // lastModifiedGte: Filter by last modified date (greater than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // lastModifiedLte: Filter by last modified date (less than or equal). (optional)
  new Date('1970-01-01T00:00:00.00Z'),
  // name: Filter by name (case-insensitive, partial match). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // ordering: Which field to use when ordering the results. (optional)
  "ordering_example",
  // page: A page number within the paginated result set. (optional)
  1,
  // pageSize: A numeric value that indicates the number of items per page. (optional)
  1,
  // search: A search term. (optional)
  "search_example",
  // status: Filter by status (accepts comma-separated values). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // workloadsAccess: Filter by workloads access (accepts comma-separated values). (optional)
  "jUR,rZ#UM/?R,Fp^l6$ARj",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | [**string**] | Filter by bucket (exact match). | (optional) defaults to undefined
 **created** | [**Date**] | Filter by creation date (exact match). | (optional) defaults to undefined
 **createdGte** | [**Date**] | Filter by creation date (greater than or equal). | (optional) defaults to undefined
 **createdLte** | [**Date**] | Filter by creation date (less than or equal). | (optional) defaults to undefined
 **description** | [**string**] | Filter by description (case-insensitive, partial match). | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined
 **lastEditor** | [**string**] | Filter by last editor (case-insensitive, partial match). | (optional) defaults to undefined
 **lastModified** | [**Date**] | Filter by last modified date (exact match). | (optional) defaults to undefined
 **lastModifiedGte** | [**Date**] | Filter by last modified date (greater than or equal). | (optional) defaults to undefined
 **lastModifiedLte** | [**Date**] | Filter by last modified date (less than or equal). | (optional) defaults to undefined
 **name** | [**string**] | Filter by name (case-insensitive, partial match). | (optional) defaults to undefined
 **ordering** | [**string**] | Which field to use when ordering the results. | (optional) defaults to undefined
 **page** | [**number**] | A page number within the paginated result set. | (optional) defaults to undefined
 **pageSize** | [**number**] | A numeric value that indicates the number of items per page. | (optional) defaults to undefined
 **search** | [**string**] | A search term. | (optional) defaults to undefined
 **status** | [**string**] | Filter by status (accepts comma-separated values). | (optional) defaults to undefined
 **workloadsAccess** | [**string**] | Filter by workloads access (accepts comma-separated values). | (optional) defaults to undefined


### Return type

**PaginatedBucketList**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of buckets retrieved successfully. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **retrieveBucket**
> BucketCreateResponse retrieveBucket(bucketName, fields?)

Retrieve details from a specific bucket.

### Example


```typescript
import { createConfiguration, StorageBucketsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new StorageBucketsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.retrieveBucket(
  // bucketName: The name of the bucket
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // fields: Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. (optional)
  "fields_example",
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucketName** | [**string**] | The name of the bucket | defaults to undefined
 **fields** | [**string**] | Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation. | (optional) defaults to undefined


### Return type

**BucketCreateResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Bucket details retrieved successfully. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateBucket**
> BucketCreateResponse updateBucket(bucketName, patchedBucketRequest?)

Update bucket information (bucket name cannot be changed)

### Example


```typescript
import { createConfiguration, StorageBucketsApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new StorageBucketsApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.updateBucket(
  // bucketName: The name of the bucket
  "jUR,rZ#UM/?R,Fp^l6$ARj",
  // patchedBucketRequest (optional)
  {
    workloadsAccess: "read_only",
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchedBucketRequest** | **PatchedBucketRequest**|  |
 **bucketName** | [**string**] | The name of the bucket | defaults to undefined


### Return type

**BucketCreateResponse**

### Authorization

[TokenAuth](README.md#TokenAuth), [BearerAuth](README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Bucket updated successfully. |  -  |
**202** | Bucket update request accepted and is being processed. |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


