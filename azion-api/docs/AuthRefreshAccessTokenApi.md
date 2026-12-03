# .AuthRefreshAccessTokenApi

All URIs are relative to *https://api.azion.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**authUserRefreshToken**](AuthRefreshAccessTokenApi.md#authUserRefreshToken) | **POST** /account/auth/token | Refresh user JWT access token


# **authUserRefreshToken**
> TokenResponse authUserRefreshToken(tokenRequest?)

Refresh JWT access token, via a POST request.

### Example


```typescript
import { createConfiguration, AuthRefreshAccessTokenApi } from '@aziontech/azion-api-v4-sdk';

const configuration = createConfiguration();
const apiInstance = new AuthRefreshAccessTokenApi(configuration);

// The parameters are positional, in the order of the signature above. To skip an optional
// one, pass undefined.
const data = await apiInstance.authUserRefreshToken(
  // tokenRequest (optional)
  {
    accountId: 1,
  },
);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **tokenRequest** | **TokenRequest**|  |


### Return type

**TokenResponse**

### Authorization

[JwtRefreshAuthentication](README.md#JwtRefreshAuthentication)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Refresh token generated successfully. |  -  |
**401** | Authentication Failed |  -  |
**403** | Permission Denied |  -  |
**400** | Validation Error |  -  |
**404** | Not Found |  -  |
**405** | Method Not Allowed |  -  |
**406** | Not Acceptable |  -  |
**429** | Throttled |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


