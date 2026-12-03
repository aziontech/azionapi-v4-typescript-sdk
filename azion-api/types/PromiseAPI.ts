import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, PromiseConfigurationOptions, wrapOptions } from '../configuration'
import { PromiseMiddleware, Middleware, PromiseMiddlewareWrapper } from '../middleware';

import { AWS4HMAC } from '../models/AWS4HMAC';
import { AWS4HMACAttributes } from '../models/AWS4HMACAttributes';
import { AWS4HMACAttributesRequest } from '../models/AWS4HMACAttributesRequest';
import { AWS4HMACRequest } from '../models/AWS4HMACRequest';
import { AWS4HMACTypeEnum } from '../models/AWS4HMACTypeEnum';
import { AWSKinesisFirehoseEndpoint } from '../models/AWSKinesisFirehoseEndpoint';
import { AWSKinesisFirehoseEndpointRequest } from '../models/AWSKinesisFirehoseEndpointRequest';
import { Address } from '../models/Address';
import { AddressLoadBalancerModule } from '../models/AddressLoadBalancerModule';
import { AddressLoadBalancerModuleRequest } from '../models/AddressLoadBalancerModuleRequest';
import { AddressModules } from '../models/AddressModules';
import { AddressModulesRequest } from '../models/AddressModulesRequest';
import { AddressRequest } from '../models/AddressRequest';
import { AlgType } from '../models/AlgType';
import { Application } from '../models/Application';
import { ApplicationAcceleratorModule } from '../models/ApplicationAcceleratorModule';
import { ApplicationAcceleratorModuleRequest } from '../models/ApplicationAcceleratorModuleRequest';
import { ApplicationCriterionArgument } from '../models/ApplicationCriterionArgument';
import { ApplicationCriterionArgumentRequest } from '../models/ApplicationCriterionArgumentRequest';
import { ApplicationCriterionField } from '../models/ApplicationCriterionField';
import { ApplicationCriterionFieldRequest } from '../models/ApplicationCriterionFieldRequest';
import { ApplicationCriterionFieldVariableEnum } from '../models/ApplicationCriterionFieldVariableEnum';
import { ApplicationModules } from '../models/ApplicationModules';
import { ApplicationModulesRequest } from '../models/ApplicationModulesRequest';
import { ApplicationRequest } from '../models/ApplicationRequest';
import { ApplicationRequestPhaseRuleEngineOrder } from '../models/ApplicationRequestPhaseRuleEngineOrder';
import { ApplicationResponse } from '../models/ApplicationResponse';
import { ApplicationResponsePhaseRuleEngineOrderRequest } from '../models/ApplicationResponsePhaseRuleEngineOrderRequest';
import { AzureBlobStorageEndpoint } from '../models/AzureBlobStorageEndpoint';
import { AzureBlobStorageEndpointRequest } from '../models/AzureBlobStorageEndpointRequest';
import { AzureMonitorEndpoint } from '../models/AzureMonitorEndpoint';
import { AzureMonitorEndpointRequest } from '../models/AzureMonitorEndpointRequest';
import { BehaviorArgs } from '../models/BehaviorArgs';
import { BehaviorArgsAttributes } from '../models/BehaviorArgsAttributes';
import { BehaviorArgsAttributesValue } from '../models/BehaviorArgsAttributesValue';
import { BehaviorCapture } from '../models/BehaviorCapture';
import { BehaviorCaptureMatchGroupsAttributes } from '../models/BehaviorCaptureMatchGroupsAttributes';
import { BehaviorNoArgs } from '../models/BehaviorNoArgs';
import { BehaviorNoArgsTypeEnum } from '../models/BehaviorNoArgsTypeEnum';
import { BigQueryEndpoint } from '../models/BigQueryEndpoint';
import { BigQueryEndpointRequest } from '../models/BigQueryEndpointRequest';
import { BrowserCacheModule } from '../models/BrowserCacheModule';
import { BrowserCacheModuleBehaviorEnum } from '../models/BrowserCacheModuleBehaviorEnum';
import { BrowserCacheModuleRequest } from '../models/BrowserCacheModuleRequest';
import { Bucket } from '../models/Bucket';
import { BucketCreate } from '../models/BucketCreate';
import { BucketCreateRequest } from '../models/BucketCreateRequest';
import { BucketCreateResponse } from '../models/BucketCreateResponse';
import { BucketObject } from '../models/BucketObject';
import { CacheModule } from '../models/CacheModule';
import { CacheModuleRequest } from '../models/CacheModuleRequest';
import { CacheSetting } from '../models/CacheSetting';
import { CacheSettingRequest } from '../models/CacheSettingRequest';
import { CacheSettingResponse } from '../models/CacheSettingResponse';
import { CacheSettingsApplicationAcceleratorModule } from '../models/CacheSettingsApplicationAcceleratorModule';
import { CacheSettingsApplicationAcceleratorModuleRequest } from '../models/CacheSettingsApplicationAcceleratorModuleRequest';
import { CacheSettingsCacheModule } from '../models/CacheSettingsCacheModule';
import { CacheSettingsCacheModuleBehaviorEnum } from '../models/CacheSettingsCacheModuleBehaviorEnum';
import { CacheSettingsCacheModuleRequest } from '../models/CacheSettingsCacheModuleRequest';
import { CacheSettingsModules } from '../models/CacheSettingsModules';
import { CacheSettingsModulesRequest } from '../models/CacheSettingsModulesRequest';
import { CacheSettingsTieredCacheModule } from '../models/CacheSettingsTieredCacheModule';
import { CacheSettingsTieredCacheModuleRequest } from '../models/CacheSettingsTieredCacheModuleRequest';
import { CacheVaryByCookiesModule } from '../models/CacheVaryByCookiesModule';
import { CacheVaryByCookiesModuleRequest } from '../models/CacheVaryByCookiesModuleRequest';
import { CacheVaryByDevicesModule } from '../models/CacheVaryByDevicesModule';
import { CacheVaryByDevicesModuleBehaviorEnum } from '../models/CacheVaryByDevicesModuleBehaviorEnum';
import { CacheVaryByDevicesModuleRequest } from '../models/CacheVaryByDevicesModuleRequest';
import { CacheVaryByMethodEnum } from '../models/CacheVaryByMethodEnum';
import { CacheVaryByQuerystringModule } from '../models/CacheVaryByQuerystringModule';
import { CacheVaryByQuerystringModuleRequest } from '../models/CacheVaryByQuerystringModuleRequest';
import { Certificate } from '../models/Certificate';
import { CertificateRequest } from '../models/CertificateRequest';
import { CertificateResponse } from '../models/CertificateResponse';
import { CertificateRevocationList } from '../models/CertificateRevocationList';
import { CertificateRevocationListResponse } from '../models/CertificateRevocationListResponse';
import { CertificateSigningRequest } from '../models/CertificateSigningRequest';
import { CiphersEnum } from '../models/CiphersEnum';
import { CloneApplicationRequest } from '../models/CloneApplicationRequest';
import { CloneFirewallRequest } from '../models/CloneFirewallRequest';
import { CloneWAFRequest } from '../models/CloneWAFRequest';
import { CodeEnum } from '../models/CodeEnum';
import { ConditionalEnum } from '../models/ConditionalEnum';
import { Connector } from '../models/Connector';
import { ConnectorHTTP } from '../models/ConnectorHTTP';
import { ConnectorHTTPAttributes } from '../models/ConnectorHTTPAttributes';
import { ConnectorHTTPAttributesRequest } from '../models/ConnectorHTTPAttributesRequest';
import { ConnectorHTTPBase } from '../models/ConnectorHTTPBase';
import { ConnectorHTTPBaseRequest } from '../models/ConnectorHTTPBaseRequest';
import { ConnectorHTTPRequest } from '../models/ConnectorHTTPRequest';
import { ConnectorLiveIngest } from '../models/ConnectorLiveIngest';
import { ConnectorLiveIngestAttributes } from '../models/ConnectorLiveIngestAttributes';
import { ConnectorLiveIngestAttributesRequest } from '../models/ConnectorLiveIngestAttributesRequest';
import { ConnectorLiveIngestBase } from '../models/ConnectorLiveIngestBase';
import { ConnectorLiveIngestBaseRequest } from '../models/ConnectorLiveIngestBaseRequest';
import { ConnectorLiveIngestRequest } from '../models/ConnectorLiveIngestRequest';
import { ConnectorRequest } from '../models/ConnectorRequest';
import { ConnectorResponse } from '../models/ConnectorResponse';
import { ConnectorStorage } from '../models/ConnectorStorage';
import { ConnectorStorageAttributes } from '../models/ConnectorStorageAttributes';
import { ConnectorStorageAttributesRequest } from '../models/ConnectorStorageAttributesRequest';
import { ConnectorStorageBase } from '../models/ConnectorStorageBase';
import { ConnectorStorageBaseRequest } from '../models/ConnectorStorageBaseRequest';
import { ConnectorStorageRequest } from '../models/ConnectorStorageRequest';
import { ContentTypeEnum } from '../models/ContentTypeEnum';
import { CriterionOperatorEnum } from '../models/CriterionOperatorEnum';
import { CustomPage } from '../models/CustomPage';
import { CustomPageRequest } from '../models/CustomPageRequest';
import { CustomPageResponse } from '../models/CustomPageResponse';
import { DNSSEC } from '../models/DNSSEC';
import { DNSSECRequest } from '../models/DNSSECRequest';
import { DNSSECResponse } from '../models/DNSSECResponse';
import { DataSource } from '../models/DataSource';
import { DataSourceEnum } from '../models/DataSourceEnum';
import { DataStream } from '../models/DataStream';
import { DataStreamRequest } from '../models/DataStreamRequest';
import { DataStreamResponse } from '../models/DataStreamResponse';
import { DatabaseDetail } from '../models/DatabaseDetail';
import { DatabaseDetailResponse } from '../models/DatabaseDetailResponse';
import { DatabaseRequest } from '../models/DatabaseRequest';
import { DatadogEndpoint } from '../models/DatadogEndpoint';
import { DatadogEndpointRequest } from '../models/DatadogEndpointRequest';
import { DelegationSigner } from '../models/DelegationSigner';
import { DeleteAsyncResponse } from '../models/DeleteAsyncResponse';
import { DeleteResponse } from '../models/DeleteResponse';
import { DeviceGroup } from '../models/DeviceGroup';
import { DeviceGroupRequest } from '../models/DeviceGroupRequest';
import { DeviceGroupResponse } from '../models/DeviceGroupResponse';
import { DnsResolutionEnum } from '../models/DnsResolutionEnum';
import { ElasticsearchEndpoint } from '../models/ElasticsearchEndpoint';
import { ElasticsearchEndpointRequest } from '../models/ElasticsearchEndpointRequest';
import { EngineVersionEnum } from '../models/EngineVersionEnum';
import { ErrorResponse } from '../models/ErrorResponse';
import { ExecutionEnvironmentEnum } from '../models/ExecutionEnvironmentEnum';
import { Firewall } from '../models/Firewall';
import { FirewallBehavior } from '../models/FirewallBehavior';
import { FirewallBehaviorArgs } from '../models/FirewallBehaviorArgs';
import { FirewallBehaviorArgsRequest } from '../models/FirewallBehaviorArgsRequest';
import { FirewallBehaviorModeEnum } from '../models/FirewallBehaviorModeEnum';
import { FirewallBehaviorNoArgs } from '../models/FirewallBehaviorNoArgs';
import { FirewallBehaviorNoArgsRequest } from '../models/FirewallBehaviorNoArgsRequest';
import { FirewallBehaviorNoArgsTypeEnum } from '../models/FirewallBehaviorNoArgsTypeEnum';
import { FirewallBehaviorObjectArgs } from '../models/FirewallBehaviorObjectArgs';
import { FirewallBehaviorObjectArgsAttributes } from '../models/FirewallBehaviorObjectArgsAttributes';
import { FirewallBehaviorObjectArgsRequest } from '../models/FirewallBehaviorObjectArgsRequest';
import { FirewallBehaviorObjectArgsRequestAttributes } from '../models/FirewallBehaviorObjectArgsRequestAttributes';
import { FirewallBehaviorRequest } from '../models/FirewallBehaviorRequest';
import { FirewallBehaviorRunFunctionAttributes } from '../models/FirewallBehaviorRunFunctionAttributes';
import { FirewallBehaviorRunFunctionAttributesRequest } from '../models/FirewallBehaviorRunFunctionAttributesRequest';
import { FirewallBehaviorSetCustomResponseAttributes } from '../models/FirewallBehaviorSetCustomResponseAttributes';
import { FirewallBehaviorSetCustomResponseAttributesRequest } from '../models/FirewallBehaviorSetCustomResponseAttributesRequest';
import { FirewallBehaviorSetRateLimitAttributes } from '../models/FirewallBehaviorSetRateLimitAttributes';
import { FirewallBehaviorSetRateLimitAttributesRequest } from '../models/FirewallBehaviorSetRateLimitAttributesRequest';
import { FirewallBehaviorSetRateLimitAttributesTypeEnum } from '../models/FirewallBehaviorSetRateLimitAttributesTypeEnum';
import { FirewallBehaviorSetWafAttributes } from '../models/FirewallBehaviorSetWafAttributes';
import { FirewallBehaviorSetWafAttributesRequest } from '../models/FirewallBehaviorSetWafAttributesRequest';
import { FirewallCriterionArgument } from '../models/FirewallCriterionArgument';
import { FirewallCriterionArgumentRequest } from '../models/FirewallCriterionArgumentRequest';
import { FirewallCriterionField } from '../models/FirewallCriterionField';
import { FirewallCriterionFieldRequest } from '../models/FirewallCriterionFieldRequest';
import { FirewallCriterionFieldVariableEnum } from '../models/FirewallCriterionFieldVariableEnum';
import { FirewallFunctionInstance } from '../models/FirewallFunctionInstance';
import { FirewallFunctionInstanceArgs } from '../models/FirewallFunctionInstanceArgs';
import { FirewallFunctionInstanceRequest } from '../models/FirewallFunctionInstanceRequest';
import { FirewallFunctionInstanceResponse } from '../models/FirewallFunctionInstanceResponse';
import { FirewallModule } from '../models/FirewallModule';
import { FirewallModuleRequest } from '../models/FirewallModuleRequest';
import { FirewallModules } from '../models/FirewallModules';
import { FirewallModulesRequest } from '../models/FirewallModulesRequest';
import { FirewallRequest } from '../models/FirewallRequest';
import { FirewallResponse } from '../models/FirewallResponse';
import { FirewallRule } from '../models/FirewallRule';
import { FirewallRuleEngineOrderRequest } from '../models/FirewallRuleEngineOrderRequest';
import { FirewallRuleRequest } from '../models/FirewallRuleRequest';
import { FirewallRuleResponse } from '../models/FirewallRuleResponse';
import { Function } from '../models/Function';
import { FunctionAzionForm } from '../models/FunctionAzionForm';
import { FunctionDefaultArgs } from '../models/FunctionDefaultArgs';
import { FunctionInstance } from '../models/FunctionInstance';
import { FunctionInstanceRequest } from '../models/FunctionInstanceRequest';
import { FunctionInstanceResponse } from '../models/FunctionInstanceResponse';
import { FunctionModule } from '../models/FunctionModule';
import { FunctionModuleRequest } from '../models/FunctionModuleRequest';
import { FunctionResponse } from '../models/FunctionResponse';
import { Functions } from '../models/Functions';
import { FunctionsRequest } from '../models/FunctionsRequest';
import { HMAC } from '../models/HMAC';
import { HMACRequest } from '../models/HMACRequest';
import { HTTPConnectionOptions } from '../models/HTTPConnectionOptions';
import { HTTPConnectionOptionsRequest } from '../models/HTTPConnectionOptionsRequest';
import { HTTPModules } from '../models/HTTPModules';
import { HTTPModulesRequest } from '../models/HTTPModulesRequest';
import { HttpPostEndpoint } from '../models/HttpPostEndpoint';
import { HttpPostEndpointRequest } from '../models/HttpPostEndpointRequest';
import { HttpProtocol } from '../models/HttpProtocol';
import { HttpProtocolRequest } from '../models/HttpProtocolRequest';
import { HttpVersionPolicyEnum } from '../models/HttpVersionPolicyEnum';
import { ImageProcessorModule } from '../models/ImageProcessorModule';
import { ImageProcessorModuleRequest } from '../models/ImageProcessorModuleRequest';
import { InfrastructureEnum } from '../models/InfrastructureEnum';
import { InputDataSource } from '../models/InputDataSource';
import { InputDataSourceAttributes } from '../models/InputDataSourceAttributes';
import { InputDataSourceAttributesRequest } from '../models/InputDataSourceAttributesRequest';
import { InputDataSourceAttributesTypeEnum } from '../models/InputDataSourceAttributesTypeEnum';
import { InputDataSourceRequest } from '../models/InputDataSourceRequest';
import { InputInputDataSourceAttributes } from '../models/InputInputDataSourceAttributes';
import { InputInputDataSourceAttributesRequest } from '../models/InputInputDataSourceAttributesRequest';
import { InputShared } from '../models/InputShared';
import { JSONAPIErrorObject } from '../models/JSONAPIErrorObject';
import { JSONAPIErrorSource } from '../models/JSONAPIErrorSource';
import { KafkaEndpoint } from '../models/KafkaEndpoint';
import { KafkaEndpointRequest } from '../models/KafkaEndpointRequest';
import { LargeFileCacheModule } from '../models/LargeFileCacheModule';
import { LargeFileCacheModuleRequest } from '../models/LargeFileCacheModuleRequest';
import { LayerEnum } from '../models/LayerEnum';
import { LimitByEnum } from '../models/LimitByEnum';
import { LoadBalancerModule } from '../models/LoadBalancerModule';
import { LoadBalancerModuleConfig } from '../models/LoadBalancerModuleConfig';
import { LoadBalancerModuleConfigRequest } from '../models/LoadBalancerModuleConfigRequest';
import { LoadBalancerModuleRequest } from '../models/LoadBalancerModuleRequest';
import { LoginRequest } from '../models/LoginRequest';
import { LoginResponse } from '../models/LoginResponse';
import { MFAToken } from '../models/MFAToken';
import { MTLS } from '../models/MTLS';
import { MTLSConfig } from '../models/MTLSConfig';
import { MTLSConfigRequest } from '../models/MTLSConfigRequest';
import { MTLSRequest } from '../models/MTLSRequest';
import { MethodEnum } from '../models/MethodEnum';
import { MinimumVersionEnum } from '../models/MinimumVersionEnum';
import { ModeEnum } from '../models/ModeEnum';
import { ModelRecord } from '../models/ModelRecord';
import { NetworkList } from '../models/NetworkList';
import { NetworkListOriginShieldIPs } from '../models/NetworkListOriginShieldIPs';
import { NetworkListOriginShieldIPsResponse } from '../models/NetworkListOriginShieldIPsResponse';
import { NetworkListRequest } from '../models/NetworkListRequest';
import { NetworkListResponse } from '../models/NetworkListResponse';
import { NetworkListSummary } from '../models/NetworkListSummary';
import { NetworkListTypeEnum } from '../models/NetworkListTypeEnum';
import { ObjectResponseAsyncData } from '../models/ObjectResponseAsyncData';
import { ObjectResponseData } from '../models/ObjectResponseData';
import { OriginIPACL } from '../models/OriginIPACL';
import { OriginIPACLRequest } from '../models/OriginIPACLRequest';
import { OriginShieldConfig } from '../models/OriginShieldConfig';
import { OriginShieldConfigRequest } from '../models/OriginShieldConfigRequest';
import { OriginShieldModule } from '../models/OriginShieldModule';
import { OriginShieldModuleRequest } from '../models/OriginShieldModuleRequest';
import { Output } from '../models/Output';
import { OutputAWSKinesisFirehoseEndpoint } from '../models/OutputAWSKinesisFirehoseEndpoint';
import { OutputAWSKinesisFirehoseEndpointRequest } from '../models/OutputAWSKinesisFirehoseEndpointRequest';
import { OutputAzureBlobStorageEndpoint } from '../models/OutputAzureBlobStorageEndpoint';
import { OutputAzureBlobStorageEndpointRequest } from '../models/OutputAzureBlobStorageEndpointRequest';
import { OutputAzureMonitorEndpoint } from '../models/OutputAzureMonitorEndpoint';
import { OutputAzureMonitorEndpointRequest } from '../models/OutputAzureMonitorEndpointRequest';
import { OutputBigQueryEndpoint } from '../models/OutputBigQueryEndpoint';
import { OutputBigQueryEndpointRequest } from '../models/OutputBigQueryEndpointRequest';
import { OutputDatadogEndpoint } from '../models/OutputDatadogEndpoint';
import { OutputDatadogEndpointRequest } from '../models/OutputDatadogEndpointRequest';
import { OutputElasticsearchEndpoint } from '../models/OutputElasticsearchEndpoint';
import { OutputElasticsearchEndpointRequest } from '../models/OutputElasticsearchEndpointRequest';
import { OutputHttpPostEndpoint } from '../models/OutputHttpPostEndpoint';
import { OutputHttpPostEndpointRequest } from '../models/OutputHttpPostEndpointRequest';
import { OutputKafkaEndpoint } from '../models/OutputKafkaEndpoint';
import { OutputKafkaEndpointRequest } from '../models/OutputKafkaEndpointRequest';
import { OutputQRadarEndpoint } from '../models/OutputQRadarEndpoint';
import { OutputQRadarEndpointRequest } from '../models/OutputQRadarEndpointRequest';
import { OutputRequest } from '../models/OutputRequest';
import { OutputS3Endpoint } from '../models/OutputS3Endpoint';
import { OutputS3EndpointRequest } from '../models/OutputS3EndpointRequest';
import { OutputSplunkEndpoint } from '../models/OutputSplunkEndpoint';
import { OutputSplunkEndpointRequest } from '../models/OutputSplunkEndpointRequest';
import { PageBase } from '../models/PageBase';
import { PageConnector } from '../models/PageConnector';
import { PageConnectorAttributes } from '../models/PageConnectorAttributes';
import { PageConnectorAttributesRequest } from '../models/PageConnectorAttributesRequest';
import { PageConnectorBase } from '../models/PageConnectorBase';
import { PageConnectorBaseRequest } from '../models/PageConnectorBaseRequest';
import { PageConnectorRequest } from '../models/PageConnectorRequest';
import { PageRequestBase } from '../models/PageRequestBase';
import { PaginatedApplicationList } from '../models/PaginatedApplicationList';
import { PaginatedBucketList } from '../models/PaginatedBucketList';
import { PaginatedCacheSettingList } from '../models/PaginatedCacheSettingList';
import { PaginatedCertificateList } from '../models/PaginatedCertificateList';
import { PaginatedCertificateRevocationList } from '../models/PaginatedCertificateRevocationList';
import { PaginatedConnectorList } from '../models/PaginatedConnectorList';
import { PaginatedCustomPageList } from '../models/PaginatedCustomPageList';
import { PaginatedDataSourceList } from '../models/PaginatedDataSourceList';
import { PaginatedDataStreamList } from '../models/PaginatedDataStreamList';
import { PaginatedDatabaseDetailList } from '../models/PaginatedDatabaseDetailList';
import { PaginatedDeviceGroupList } from '../models/PaginatedDeviceGroupList';
import { PaginatedEdgeFunctionList } from '../models/PaginatedEdgeFunctionList';
import { PaginatedFirewallFunctionInstanceList } from '../models/PaginatedFirewallFunctionInstanceList';
import { PaginatedFirewallList } from '../models/PaginatedFirewallList';
import { PaginatedFirewallRuleList } from '../models/PaginatedFirewallRuleList';
import { PaginatedFunctionInstanceList } from '../models/PaginatedFunctionInstanceList';
import { PaginatedNetworkListSummaryList } from '../models/PaginatedNetworkListSummaryList';
import { PaginatedRecordList } from '../models/PaginatedRecordList';
import { PaginatedRequestPhaseRuleList } from '../models/PaginatedRequestPhaseRuleList';
import { PaginatedResponsePhaseRuleList } from '../models/PaginatedResponsePhaseRuleList';
import { PaginatedTOTPDeviceList } from '../models/PaginatedTOTPDeviceList';
import { PaginatedTemplateList } from '../models/PaginatedTemplateList';
import { PaginatedWAFList } from '../models/PaginatedWAFList';
import { PaginatedWAFRuleList } from '../models/PaginatedWAFRuleList';
import { PaginatedWorkloadList } from '../models/PaginatedWorkloadList';
import { PaginatedZoneList } from '../models/PaginatedZoneList';
import { PatchedApplicationRequest } from '../models/PatchedApplicationRequest';
import { PatchedBucketRequest } from '../models/PatchedBucketRequest';
import { PatchedCacheSettingRequest } from '../models/PatchedCacheSettingRequest';
import { PatchedCertificate } from '../models/PatchedCertificate';
import { PatchedCertificateRevocationList } from '../models/PatchedCertificateRevocationList';
import { PatchedConnectorHTTPBaseRequest } from '../models/PatchedConnectorHTTPBaseRequest';
import { PatchedConnectorHTTPRequest } from '../models/PatchedConnectorHTTPRequest';
import { PatchedConnectorLiveIngestBaseRequest } from '../models/PatchedConnectorLiveIngestBaseRequest';
import { PatchedConnectorLiveIngestRequest } from '../models/PatchedConnectorLiveIngestRequest';
import { PatchedConnectorRequest } from '../models/PatchedConnectorRequest';
import { PatchedConnectorStorageBaseRequest } from '../models/PatchedConnectorStorageBaseRequest';
import { PatchedConnectorStorageRequest } from '../models/PatchedConnectorStorageRequest';
import { PatchedCustomPageRequest } from '../models/PatchedCustomPageRequest';
import { PatchedDNSSECRequest } from '../models/PatchedDNSSECRequest';
import { PatchedDataStreamRequest } from '../models/PatchedDataStreamRequest';
import { PatchedDeviceGroupRequest } from '../models/PatchedDeviceGroupRequest';
import { PatchedFirewallFunctionInstanceRequest } from '../models/PatchedFirewallFunctionInstanceRequest';
import { PatchedFirewallRequest } from '../models/PatchedFirewallRequest';
import { PatchedFirewallRuleRequest } from '../models/PatchedFirewallRuleRequest';
import { PatchedFunctionInstanceRequest } from '../models/PatchedFunctionInstanceRequest';
import { PatchedFunctionsRequest } from '../models/PatchedFunctionsRequest';
import { PatchedNetworkListRequest } from '../models/PatchedNetworkListRequest';
import { PatchedRecordRequest } from '../models/PatchedRecordRequest';
import { PatchedRequestPhaseRule } from '../models/PatchedRequestPhaseRule';
import { PatchedResponsePhaseRuleRequest } from '../models/PatchedResponsePhaseRuleRequest';
import { PatchedTemplateRequest } from '../models/PatchedTemplateRequest';
import { PatchedUpdateZoneRequest } from '../models/PatchedUpdateZoneRequest';
import { PatchedWAFRequest } from '../models/PatchedWAFRequest';
import { PatchedWAFRuleRequest } from '../models/PatchedWAFRuleRequest';
import { PatchedWorkloadRequest } from '../models/PatchedWorkloadRequest';
import { Protocols } from '../models/Protocols';
import { ProtocolsRequest } from '../models/ProtocolsRequest';
import { Purge } from '../models/Purge';
import { PurgeRequest } from '../models/PurgeRequest';
import { PurgeResponse } from '../models/PurgeResponse';
import { QRadarEndpoint } from '../models/QRadarEndpoint';
import { QRadarEndpointRequest } from '../models/QRadarEndpointRequest';
import { RecordRequest } from '../models/RecordRequest';
import { RecordResponse } from '../models/RecordResponse';
import { RegionEnum } from '../models/RegionEnum';
import { RequestPhaseBehavior } from '../models/RequestPhaseBehavior';
import { RequestPhaseBehaviorRequest } from '../models/RequestPhaseBehaviorRequest';
import { RequestPhaseRule } from '../models/RequestPhaseRule';
import { RequestPhaseRuleRequest } from '../models/RequestPhaseRuleRequest';
import { RequestPhaseRuleResponse } from '../models/RequestPhaseRuleResponse';
import { ResponseBucketObject } from '../models/ResponseBucketObject';
import { ResponseLogin } from '../models/ResponseLogin';
import { ResponsePhaseBehavior } from '../models/ResponsePhaseBehavior';
import { ResponsePhaseBehaviorRequest } from '../models/ResponsePhaseBehaviorRequest';
import { ResponsePhaseRule } from '../models/ResponsePhaseRule';
import { ResponsePhaseRuleRequest } from '../models/ResponsePhaseRuleRequest';
import { ResponsePhaseRuleResponse } from '../models/ResponsePhaseRuleResponse';
import { RuleIdEnum } from '../models/RuleIdEnum';
import { RulesetsEnum } from '../models/RulesetsEnum';
import { RuntimeEnum } from '../models/RuntimeEnum';
import { S3Endpoint } from '../models/S3Endpoint';
import { S3EndpointRequest } from '../models/S3EndpointRequest';
import { SQLResult } from '../models/SQLResult';
import { SQLResultResponse } from '../models/SQLResultResponse';
import { SQLStatementsRequest } from '../models/SQLStatementsRequest';
import { SensitivityEnum } from '../models/SensitivityEnum';
import { ServerRoleEnum } from '../models/ServerRoleEnum';
import { SplunkEndpoint } from '../models/SplunkEndpoint';
import { SplunkEndpointRequest } from '../models/SplunkEndpointRequest';
import { StateCacheModule } from '../models/StateCacheModule';
import { StateCacheModuleRequest } from '../models/StateCacheModuleRequest';
import { StateExecutedResponse } from '../models/StateExecutedResponse';
import { SuccessObjectOperation } from '../models/SuccessObjectOperation';
import { SuccessObjectOperationAsync } from '../models/SuccessObjectOperationAsync';
import { TLSWorkload } from '../models/TLSWorkload';
import { TLSWorkloadRequest } from '../models/TLSWorkloadRequest';
import { TOTPDevice } from '../models/TOTPDevice';
import { TOTPDeviceList } from '../models/TOTPDeviceList';
import { TOTPDeviceResponse } from '../models/TOTPDeviceResponse';
import { TOTPVerificationRequest } from '../models/TOTPVerificationRequest';
import { Template } from '../models/Template';
import { TemplateRequest } from '../models/TemplateRequest';
import { TemplateResponse } from '../models/TemplateResponse';
import { ThreatEnum } from '../models/ThreatEnum';
import { ThresholdsConfigField } from '../models/ThresholdsConfigField';
import { ThresholdsConfigFieldRequest } from '../models/ThresholdsConfigFieldRequest';
import { Token } from '../models/Token';
import { TokenPair } from '../models/TokenPair';
import { TokenPairResponse } from '../models/TokenPairResponse';
import { TokenRequest } from '../models/TokenRequest';
import { TokenResponse } from '../models/TokenResponse';
import { TopologyEnum } from '../models/TopologyEnum';
import { Transform } from '../models/Transform';
import { TransformFilterWorkloads } from '../models/TransformFilterWorkloads';
import { TransformFilterWorkloadsAttributes } from '../models/TransformFilterWorkloadsAttributes';
import { TransformFilterWorkloadsAttributesRequest } from '../models/TransformFilterWorkloadsAttributesRequest';
import { TransformFilterWorkloadsAttributesTypeEnum } from '../models/TransformFilterWorkloadsAttributesTypeEnum';
import { TransformFilterWorkloadsRequest } from '../models/TransformFilterWorkloadsRequest';
import { TransformRenderTemplate } from '../models/TransformRenderTemplate';
import { TransformRenderTemplateAttributes } from '../models/TransformRenderTemplateAttributes';
import { TransformRenderTemplateAttributesRequest } from '../models/TransformRenderTemplateAttributesRequest';
import { TransformRenderTemplateAttributesTypeEnum } from '../models/TransformRenderTemplateAttributesTypeEnum';
import { TransformRenderTemplateRequest } from '../models/TransformRenderTemplateRequest';
import { TransformRequest } from '../models/TransformRequest';
import { TransformSampling } from '../models/TransformSampling';
import { TransformSamplingAttributes } from '../models/TransformSamplingAttributes';
import { TransformSamplingAttributesRequest } from '../models/TransformSamplingAttributesRequest';
import { TransformSamplingAttributesTypeEnum } from '../models/TransformSamplingAttributesTypeEnum';
import { TransformSamplingRequest } from '../models/TransformSamplingRequest';
import { TransformShared } from '../models/TransformShared';
import { TransformTransformFilterWorkloadsAttributes } from '../models/TransformTransformFilterWorkloadsAttributes';
import { TransformTransformFilterWorkloadsAttributesRequest } from '../models/TransformTransformFilterWorkloadsAttributesRequest';
import { TransformTransformRenderTemplateAttributes } from '../models/TransformTransformRenderTemplateAttributes';
import { TransformTransformRenderTemplateAttributesRequest } from '../models/TransformTransformRenderTemplateAttributesRequest';
import { TransformTransformSamplingAttributes } from '../models/TransformTransformSamplingAttributes';
import { TransformTransformSamplingAttributesRequest } from '../models/TransformTransformSamplingAttributesRequest';
import { TransportPolicyEnum } from '../models/TransportPolicyEnum';
import { UpdateZoneRequest } from '../models/UpdateZoneRequest';
import { UserLoginMethodResponse } from '../models/UserLoginMethodResponse';
import { VerificationEnum } from '../models/VerificationEnum';
import { WAF } from '../models/WAF';
import { WAFEngineSettingsAttributesField } from '../models/WAFEngineSettingsAttributesField';
import { WAFEngineSettingsAttributesFieldRequest } from '../models/WAFEngineSettingsAttributesFieldRequest';
import { WAFEngineSettingsField } from '../models/WAFEngineSettingsField';
import { WAFEngineSettingsFieldRequest } from '../models/WAFEngineSettingsFieldRequest';
import { WAFEngineSettingsFieldTypeEnum } from '../models/WAFEngineSettingsFieldTypeEnum';
import { WAFExceptionCondition } from '../models/WAFExceptionCondition';
import { WAFExceptionConditionRequest } from '../models/WAFExceptionConditionRequest';
import { WAFExceptionGenericCondition } from '../models/WAFExceptionGenericCondition';
import { WAFExceptionGenericConditionMatchEnum } from '../models/WAFExceptionGenericConditionMatchEnum';
import { WAFExceptionGenericConditionRequest } from '../models/WAFExceptionGenericConditionRequest';
import { WAFExceptionSpecificConditionOnName } from '../models/WAFExceptionSpecificConditionOnName';
import { WAFExceptionSpecificConditionOnNameMatchEnum } from '../models/WAFExceptionSpecificConditionOnNameMatchEnum';
import { WAFExceptionSpecificConditionOnNameRequest } from '../models/WAFExceptionSpecificConditionOnNameRequest';
import { WAFExceptionSpecificConditionOnValue } from '../models/WAFExceptionSpecificConditionOnValue';
import { WAFExceptionSpecificConditionOnValueMatchEnum } from '../models/WAFExceptionSpecificConditionOnValueMatchEnum';
import { WAFExceptionSpecificConditionOnValueRequest } from '../models/WAFExceptionSpecificConditionOnValueRequest';
import { WAFRequest } from '../models/WAFRequest';
import { WAFResponse } from '../models/WAFResponse';
import { WAFRule } from '../models/WAFRule';
import { WAFRuleOperatorEnum } from '../models/WAFRuleOperatorEnum';
import { WAFRuleRequest } from '../models/WAFRuleRequest';
import { WAFRuleResponse } from '../models/WAFRuleResponse';
import { Workload } from '../models/Workload';
import { WorkloadDomainAvailability } from '../models/WorkloadDomainAvailability';
import { WorkloadDomainAvailabilityReasonEnum } from '../models/WorkloadDomainAvailabilityReasonEnum';
import { WorkloadDomainAvailabilityResponse } from '../models/WorkloadDomainAvailabilityResponse';
import { WorkloadRequest } from '../models/WorkloadRequest';
import { WorkloadResponse } from '../models/WorkloadResponse';
import { Zone } from '../models/Zone';
import { ZoneRequest } from '../models/ZoneRequest';
import { ZoneResponse } from '../models/ZoneResponse';
import { ObservableApplicationsApi } from './ObservableAPI';

import { ApplicationsApiRequestFactory, ApplicationsApiResponseProcessor} from "../apis/ApplicationsApi";
export class PromiseApplicationsApi {
    private api: ObservableApplicationsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsApiRequestFactory,
        responseProcessor?: ApplicationsApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param applicationId A unique integer value identifying the application.
     * @param cloneApplicationRequest
     */
    public cloneApplicationWithHttpInfo(applicationId: number, cloneApplicationRequest: CloneApplicationRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneApplicationWithHttpInfo(applicationId, cloneApplicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param applicationId A unique integer value identifying the application.
     * @param cloneApplicationRequest
     */
    public cloneApplication(applicationId: number, cloneApplicationRequest: CloneApplicationRequest, _options?: PromiseConfigurationOptions): Promise<ApplicationResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneApplication(applicationId, cloneApplicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param applicationRequest
     */
    public createApplicationWithHttpInfo(applicationRequest: ApplicationRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationWithHttpInfo(applicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param applicationRequest
     */
    public createApplication(applicationRequest: ApplicationRequest, _options?: PromiseConfigurationOptions): Promise<ApplicationResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplication(applicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param applicationId A unique integer value identifying the application.
     */
    public deleteApplicationWithHttpInfo(applicationId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationWithHttpInfo(applicationId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param applicationId A unique integer value identifying the application.
     */
    public deleteApplication(applicationId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplication(applicationId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Applications owned by your account.
     * List Applications
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationsWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedApplicationList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationsWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Applications owned by your account.
     * List Applications
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplications(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedApplicationList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplications(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [patchedApplicationRequest]
     */
    public partialUpdateApplicationWithHttpInfo(applicationId: number, patchedApplicationRequest?: PatchedApplicationRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationWithHttpInfo(applicationId, patchedApplicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [patchedApplicationRequest]
     */
    public partialUpdateApplication(applicationId: number, patchedApplicationRequest?: PatchedApplicationRequest, _options?: PromiseConfigurationOptions): Promise<ApplicationResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplication(applicationId, patchedApplicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationWithHttpInfo(applicationId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationWithHttpInfo(applicationId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplication(applicationId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<ApplicationResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplication(applicationId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequest
     */
    public updateApplicationWithHttpInfo(applicationId: number, applicationRequest: ApplicationRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationWithHttpInfo(applicationId, applicationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequest
     */
    public updateApplication(applicationId: number, applicationRequest: ApplicationRequest, _options?: PromiseConfigurationOptions): Promise<ApplicationResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplication(applicationId, applicationRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableApplicationsCacheSettingsApi } from './ObservableAPI';

import { ApplicationsCacheSettingsApiRequestFactory, ApplicationsCacheSettingsApiResponseProcessor} from "../apis/ApplicationsCacheSettingsApi";
export class PromiseApplicationsCacheSettingsApi {
    private api: ObservableApplicationsCacheSettingsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsCacheSettingsApiRequestFactory,
        responseProcessor?: ApplicationsCacheSettingsApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsCacheSettingsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingRequest
     */
    public createCacheSettingWithHttpInfo(applicationId: number, cacheSettingRequest: CacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCacheSettingWithHttpInfo(applicationId, cacheSettingRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingRequest
     */
    public createCacheSetting(applicationId: number, cacheSettingRequest: CacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<CacheSettingResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCacheSetting(applicationId, cacheSettingRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     */
    public deleteCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCacheSettingWithHttpInfo(applicationId, cacheSettingId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     */
    public deleteCacheSetting(applicationId: number, cacheSettingId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCacheSetting(applicationId, cacheSettingId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Cache Settings owned by your account.
     * List all Applications Cache Settings
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCacheSettingsWithHttpInfo(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedCacheSettingList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCacheSettingsWithHttpInfo(applicationId, fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Cache Settings owned by your account.
     * List all Applications Cache Settings
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCacheSettings(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedCacheSettingList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCacheSettings(applicationId, fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [patchedCacheSettingRequest]
     */
    public partialUpdateCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, patchedCacheSettingRequest?: PatchedCacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCacheSettingWithHttpInfo(applicationId, cacheSettingId, patchedCacheSettingRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [patchedCacheSettingRequest]
     */
    public partialUpdateCacheSetting(applicationId: number, cacheSettingId: number, patchedCacheSettingRequest?: PatchedCacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<CacheSettingResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCacheSetting(applicationId, cacheSettingId, patchedCacheSettingRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCacheSettingWithHttpInfo(applicationId, cacheSettingId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCacheSetting(applicationId: number, cacheSettingId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<CacheSettingResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCacheSetting(applicationId, cacheSettingId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param cacheSettingRequest
     */
    public updateCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, cacheSettingRequest: CacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCacheSettingWithHttpInfo(applicationId, cacheSettingId, cacheSettingRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param cacheSettingRequest
     */
    public updateCacheSetting(applicationId: number, cacheSettingId: number, cacheSettingRequest: CacheSettingRequest, _options?: PromiseConfigurationOptions): Promise<CacheSettingResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCacheSetting(applicationId, cacheSettingId, cacheSettingRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableApplicationsDeviceGroupsApi } from './ObservableAPI';

import { ApplicationsDeviceGroupsApiRequestFactory, ApplicationsDeviceGroupsApiResponseProcessor} from "../apis/ApplicationsDeviceGroupsApi";
export class PromiseApplicationsDeviceGroupsApi {
    private api: ObservableApplicationsDeviceGroupsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsDeviceGroupsApiRequestFactory,
        responseProcessor?: ApplicationsDeviceGroupsApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsDeviceGroupsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupRequest
     */
    public createDeviceGroupWithHttpInfo(applicationId: number, deviceGroupRequest: DeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDeviceGroupWithHttpInfo(applicationId, deviceGroupRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupRequest
     */
    public createDeviceGroup(applicationId: number, deviceGroupRequest: DeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<DeviceGroupResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDeviceGroup(applicationId, deviceGroupRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     */
    public deleteDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDeviceGroupWithHttpInfo(applicationId, deviceGroupId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     */
    public deleteDeviceGroup(applicationId: number, deviceGroupId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDeviceGroup(applicationId, deviceGroupId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Device Groups owned by your account.
     * List Applications Device Groups
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [userAgent] Filter by user agent (case-insensitive, partial match).
     */
    public listDeviceGroupsWithHttpInfo(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, userAgent?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedDeviceGroupList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDeviceGroupsWithHttpInfo(applicationId, fields, id, name, ordering, page, pageSize, search, userAgent, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Device Groups owned by your account.
     * List Applications Device Groups
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [userAgent] Filter by user agent (case-insensitive, partial match).
     */
    public listDeviceGroups(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, userAgent?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedDeviceGroupList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDeviceGroups(applicationId, fields, id, name, ordering, page, pageSize, search, userAgent, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [patchedDeviceGroupRequest]
     */
    public partialUpdateDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, patchedDeviceGroupRequest?: PatchedDeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDeviceGroupWithHttpInfo(applicationId, deviceGroupId, patchedDeviceGroupRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [patchedDeviceGroupRequest]
     */
    public partialUpdateDeviceGroup(applicationId: number, deviceGroupId: number, patchedDeviceGroupRequest?: PatchedDeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<DeviceGroupResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDeviceGroup(applicationId, deviceGroupId, patchedDeviceGroupRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDeviceGroupWithHttpInfo(applicationId, deviceGroupId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDeviceGroup(applicationId: number, deviceGroupId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<DeviceGroupResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDeviceGroup(applicationId, deviceGroupId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param deviceGroupRequest
     */
    public updateDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, deviceGroupRequest: DeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDeviceGroupWithHttpInfo(applicationId, deviceGroupId, deviceGroupRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param deviceGroupRequest
     */
    public updateDeviceGroup(applicationId: number, deviceGroupId: number, deviceGroupRequest: DeviceGroupRequest, _options?: PromiseConfigurationOptions): Promise<DeviceGroupResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDeviceGroup(applicationId, deviceGroupId, deviceGroupRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableApplicationsFunctionApi } from './ObservableAPI';

import { ApplicationsFunctionApiRequestFactory, ApplicationsFunctionApiResponseProcessor} from "../apis/ApplicationsFunctionApi";
export class PromiseApplicationsFunctionApi {
    private api: ObservableApplicationsFunctionApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsFunctionApiRequestFactory,
        responseProcessor?: ApplicationsFunctionApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsFunctionApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionInstanceRequest
     */
    public createApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationFunctionInstanceWithHttpInfo(applicationId, functionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionInstanceRequest
     */
    public createApplicationFunctionInstance(applicationId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationFunctionInstance(applicationId, functionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteApplicationFunctionInstance(applicationId: number, functionId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationFunctionInstance(applicationId, functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Function Instances for a specific Application owned by your account.
     * List Function Instances
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationFunctionInstancesWithHttpInfo(applicationId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedFunctionInstanceList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationFunctionInstancesWithHttpInfo(applicationId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Function Instances for a specific Application owned by your account.
     * List Function Instances
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationFunctionInstances(applicationId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedFunctionInstanceList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationFunctionInstances(applicationId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFunctionInstanceRequest]
     */
    public partialUpdateApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, patchedFunctionInstanceRequest?: PatchedFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, patchedFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFunctionInstanceRequest]
     */
    public partialUpdateApplicationFunctionInstance(applicationId: number, functionId: number, patchedFunctionInstanceRequest?: PatchedFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationFunctionInstance(applicationId, functionId, patchedFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationFunctionInstance(applicationId: number, functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<FunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationFunctionInstance(applicationId, functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param functionInstanceRequest
     */
    public updateApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, functionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param functionInstanceRequest
     */
    public updateApplicationFunctionInstance(applicationId: number, functionId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationFunctionInstance(applicationId, functionId, functionInstanceRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableApplicationsRequestRulesApi } from './ObservableAPI';

import { ApplicationsRequestRulesApiRequestFactory, ApplicationsRequestRulesApiResponseProcessor} from "../apis/ApplicationsRequestRulesApi";
export class PromiseApplicationsRequestRulesApi {
    private api: ObservableApplicationsRequestRulesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsRequestRulesApiRequestFactory,
        responseProcessor?: ApplicationsRequestRulesApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsRequestRulesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestPhaseRuleRequest
     */
    public createApplicationRequestRuleWithHttpInfo(applicationId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationRequestRuleWithHttpInfo(applicationId, requestPhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestPhaseRuleRequest
     */
    public createApplicationRequestRule(applicationId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationRequestRule(applicationId, requestPhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteApplicationRequestRule(applicationId: number, requestRuleId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationRequestRule(applicationId, requestRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationRequestRulesWithHttpInfo(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedRequestPhaseRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationRequestRulesWithHttpInfo(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationRequestRules(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedRequestPhaseRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationRequestRules(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedRequestPhaseRule]
     */
    public partialUpdateApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, patchedRequestPhaseRule?: PatchedRequestPhaseRule, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, patchedRequestPhaseRule, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedRequestPhaseRule]
     */
    public partialUpdateApplicationRequestRule(applicationId: number, requestRuleId: number, patchedRequestPhaseRule?: PatchedRequestPhaseRule, _options?: PromiseConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationRequestRule(applicationId, requestRuleId, patchedRequestPhaseRule, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationRequestRule(applicationId: number, requestRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationRequestRule(applicationId, requestRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param requestPhaseRuleRequest
     */
    public updateApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, requestPhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param requestPhaseRuleRequest
     */
    public updateApplicationRequestRule(applicationId: number, requestRuleId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationRequestRule(applicationId, requestRuleId, requestPhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequestPhaseRuleEngineOrder
     * @param [search] A search term.
     */
    public updateApplicationRequestRulesOrderWithHttpInfo(applicationId: number, applicationRequestPhaseRuleEngineOrder: ApplicationRequestPhaseRuleEngineOrder, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedRequestPhaseRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationRequestRulesOrderWithHttpInfo(applicationId, applicationRequestPhaseRuleEngineOrder, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequestPhaseRuleEngineOrder
     * @param [search] A search term.
     */
    public updateApplicationRequestRulesOrder(applicationId: number, applicationRequestPhaseRuleEngineOrder: ApplicationRequestPhaseRuleEngineOrder, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedRequestPhaseRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationRequestRulesOrder(applicationId, applicationRequestPhaseRuleEngineOrder, search, observableOptions);
        return result.toPromise();
    }


}



import { ObservableApplicationsResponseRulesApi } from './ObservableAPI';

import { ApplicationsResponseRulesApiRequestFactory, ApplicationsResponseRulesApiResponseProcessor} from "../apis/ApplicationsResponseRulesApi";
export class PromiseApplicationsResponseRulesApi {
    private api: ObservableApplicationsResponseRulesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsResponseRulesApiRequestFactory,
        responseProcessor?: ApplicationsResponseRulesApiResponseProcessor
    ) {
        this.api = new ObservableApplicationsResponseRulesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responsePhaseRuleRequest
     */
    public createApplicationResponseRuleWithHttpInfo(applicationId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationResponseRuleWithHttpInfo(applicationId, responsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responsePhaseRuleRequest
     */
    public createApplicationResponseRule(applicationId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createApplicationResponseRule(applicationId, responsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     */
    public deleteApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     */
    public deleteApplicationResponseRule(applicationId: number, responseRuleId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteApplicationResponseRule(applicationId, responseRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationResponseRulesWithHttpInfo(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedResponsePhaseRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationResponseRulesWithHttpInfo(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listApplicationResponseRules(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedResponsePhaseRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listApplicationResponseRules(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [patchedResponsePhaseRuleRequest]
     */
    public partialUpdateApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, patchedResponsePhaseRuleRequest?: PatchedResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, patchedResponsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [patchedResponsePhaseRuleRequest]
     */
    public partialUpdateApplicationResponseRule(applicationId: number, responseRuleId: number, patchedResponsePhaseRuleRequest?: PatchedResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateApplicationResponseRule(applicationId, responseRuleId, patchedResponsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationResponseRule(applicationId: number, responseRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveApplicationResponseRule(applicationId, responseRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param responsePhaseRuleRequest
     */
    public updateApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, responsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param responsePhaseRuleRequest
     */
    public updateApplicationResponseRule(applicationId: number, responseRuleId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: PromiseConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationResponseRule(applicationId, responseRuleId, responsePhaseRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationResponsePhaseRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public updateApplicationResponseRulesOrderWithHttpInfo(applicationId: number, applicationResponsePhaseRuleEngineOrderRequest: ApplicationResponsePhaseRuleEngineOrderRequest, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedResponsePhaseRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationResponseRulesOrderWithHttpInfo(applicationId, applicationResponsePhaseRuleEngineOrderRequest, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationResponsePhaseRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public updateApplicationResponseRulesOrder(applicationId: number, applicationResponsePhaseRuleEngineOrderRequest: ApplicationResponsePhaseRuleEngineOrderRequest, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedResponsePhaseRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateApplicationResponseRulesOrder(applicationId, applicationResponsePhaseRuleEngineOrderRequest, search, observableOptions);
        return result.toPromise();
    }


}



import { ObservableAuthLoginApi } from './ObservableAPI';

import { AuthLoginApiRequestFactory, AuthLoginApiResponseProcessor} from "../apis/AuthLoginApi";
export class PromiseAuthLoginApi {
    private api: ObservableAuthLoginApi

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthLoginApiRequestFactory,
        responseProcessor?: AuthLoginApiResponseProcessor
    ) {
        this.api = new ObservableAuthLoginApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param loginRequest
     */
    public authUserLoginWithHttpInfo(loginRequest: LoginRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponseLogin>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserLoginWithHttpInfo(loginRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param loginRequest
     */
    public authUserLogin(loginRequest: LoginRequest, _options?: PromiseConfigurationOptions): Promise<ResponseLogin> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserLogin(loginRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param [email] Email address of the user
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public authUserLoginMethodWithHttpInfo(email?: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<UserLoginMethodResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserLoginMethodWithHttpInfo(email, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param [email] Email address of the user
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public authUserLoginMethod(email?: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<UserLoginMethodResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserLoginMethod(email, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param tOTPVerificationRequest
     */
    public totpVerifyWithHttpInfo(tOTPVerificationRequest: TOTPVerificationRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TokenPairResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.totpVerifyWithHttpInfo(tOTPVerificationRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param tOTPVerificationRequest
     */
    public totpVerify(tOTPVerificationRequest: TOTPVerificationRequest, _options?: PromiseConfigurationOptions): Promise<TokenPairResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.totpVerify(tOTPVerificationRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableAuthMFATOTPDeviceApi } from './ObservableAPI';

import { AuthMFATOTPDeviceApiRequestFactory, AuthMFATOTPDeviceApiResponseProcessor} from "../apis/AuthMFATOTPDeviceApi";
export class PromiseAuthMFATOTPDeviceApi {
    private api: ObservableAuthMFATOTPDeviceApi

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthMFATOTPDeviceApiRequestFactory,
        responseProcessor?: AuthMFATOTPDeviceApiResponseProcessor
    ) {
        this.api = new ObservableAuthMFATOTPDeviceApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param [body]
     */
    public createTotpDeviceWithHttpInfo(body?: any, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TOTPDeviceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createTotpDeviceWithHttpInfo(body, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param [body]
     */
    public createTotpDevice(body?: any, _options?: PromiseConfigurationOptions): Promise<TOTPDeviceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createTotpDevice(body, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param deviceId A unique integer value identifying the TOTP device.
     */
    public deleteTotpDeviceWithHttpInfo(deviceId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteTotpDeviceWithHttpInfo(deviceId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param deviceId A unique integer value identifying the TOTP device.
     */
    public deleteTotpDevice(deviceId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteTotpDevice(deviceId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all totp devices for user account and descendant accounts.
     * List of TOTP devices
     * @param [confirmed] Filter by confirmed status.
     * @param [email] Filter by user\&#39;s email (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by user\&#39;s first name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listTotpDevicesWithHttpInfo(confirmed?: boolean, email?: string, fields?: string, id?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedTOTPDeviceList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listTotpDevicesWithHttpInfo(confirmed, email, fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all totp devices for user account and descendant accounts.
     * List of TOTP devices
     * @param [confirmed] Filter by confirmed status.
     * @param [email] Filter by user\&#39;s email (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by user\&#39;s first name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listTotpDevices(confirmed?: boolean, email?: string, fields?: string, id?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedTOTPDeviceList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listTotpDevices(confirmed, email, fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }


}



import { ObservableAuthRefreshAccessTokenApi } from './ObservableAPI';

import { AuthRefreshAccessTokenApiRequestFactory, AuthRefreshAccessTokenApiResponseProcessor} from "../apis/AuthRefreshAccessTokenApi";
export class PromiseAuthRefreshAccessTokenApi {
    private api: ObservableAuthRefreshAccessTokenApi

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthRefreshAccessTokenApiRequestFactory,
        responseProcessor?: AuthRefreshAccessTokenApiResponseProcessor
    ) {
        this.api = new ObservableAuthRefreshAccessTokenApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param [tokenRequest]
     */
    public authUserRefreshTokenWithHttpInfo(tokenRequest?: TokenRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TokenResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserRefreshTokenWithHttpInfo(tokenRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param [tokenRequest]
     */
    public authUserRefreshToken(tokenRequest?: TokenRequest, _options?: PromiseConfigurationOptions): Promise<TokenResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserRefreshToken(tokenRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableAuthRevokeApi } from './ObservableAPI';

import { AuthRevokeApiRequestFactory, AuthRevokeApiResponseProcessor} from "../apis/AuthRevokeApi";
export class PromiseAuthRevokeApi {
    private api: ObservableAuthRevokeApi

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthRevokeApiRequestFactory,
        responseProcessor?: AuthRevokeApiResponseProcessor
    ) {
        this.api = new ObservableAuthRevokeApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param [body]
     */
    public authUserRevokeWithHttpInfo(body?: any, _options?: PromiseConfigurationOptions): Promise<HttpInfo<StateExecutedResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserRevokeWithHttpInfo(body, observableOptions);
        return result.toPromise();
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param [body]
     */
    public authUserRevoke(body?: any, _options?: PromiseConfigurationOptions): Promise<StateExecutedResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.authUserRevoke(body, observableOptions);
        return result.toPromise();
    }


}



import { ObservableConnectorsApi } from './ObservableAPI';

import { ConnectorsApiRequestFactory, ConnectorsApiResponseProcessor} from "../apis/ConnectorsApi";
export class PromiseConnectorsApi {
    private api: ObservableConnectorsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ConnectorsApiRequestFactory,
        responseProcessor?: ConnectorsApiResponseProcessor
    ) {
        this.api = new ObservableConnectorsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param [connectorRequest]
     */
    public createConnectorWithHttpInfo(connectorRequest?: ConnectorRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createConnectorWithHttpInfo(connectorRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param [connectorRequest]
     */
    public createConnector(connectorRequest?: ConnectorRequest, _options?: PromiseConfigurationOptions): Promise<ConnectorResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createConnector(connectorRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param connectorId A unique integer value identifying the connector.
     */
    public deleteConnectorWithHttpInfo(connectorId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteConnectorWithHttpInfo(connectorId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param connectorId A unique integer value identifying the connector.
     */
    public deleteConnector(connectorId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteConnector(connectorId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Connectors owned by your account.
     * List Connectors
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [typeIn] Filter by type (accepts comma-separated values).
     */
    public listConnectorsWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, typeIn?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedConnectorList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listConnectorsWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, typeIn, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Connectors owned by your account.
     * List Connectors
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [typeIn] Filter by type (accepts comma-separated values).
     */
    public listConnectors(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, typeIn?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedConnectorList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listConnectors(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, typeIn, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [patchedConnectorRequest]
     */
    public partialUpdateConnectorWithHttpInfo(connectorId: number, patchedConnectorRequest?: PatchedConnectorRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateConnectorWithHttpInfo(connectorId, patchedConnectorRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [patchedConnectorRequest]
     */
    public partialUpdateConnector(connectorId: number, patchedConnectorRequest?: PatchedConnectorRequest, _options?: PromiseConfigurationOptions): Promise<ConnectorResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateConnector(connectorId, patchedConnectorRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveConnectorWithHttpInfo(connectorId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveConnectorWithHttpInfo(connectorId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveConnector(connectorId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<ConnectorResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveConnector(connectorId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [connectorRequest]
     */
    public updateConnectorWithHttpInfo(connectorId: number, connectorRequest?: ConnectorRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateConnectorWithHttpInfo(connectorId, connectorRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [connectorRequest]
     */
    public updateConnector(connectorId: number, connectorRequest?: ConnectorRequest, _options?: PromiseConfigurationOptions): Promise<ConnectorResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateConnector(connectorId, connectorRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableCustomPagesApi } from './ObservableAPI';

import { CustomPagesApiRequestFactory, CustomPagesApiResponseProcessor} from "../apis/CustomPagesApi";
export class PromiseCustomPagesApi {
    private api: ObservableCustomPagesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: CustomPagesApiRequestFactory,
        responseProcessor?: CustomPagesApiResponseProcessor
    ) {
        this.api = new ObservableCustomPagesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param customPageRequest
     */
    public createCustomPageWithHttpInfo(customPageRequest: CustomPageRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCustomPageWithHttpInfo(customPageRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param customPageRequest
     */
    public createCustomPage(customPageRequest: CustomPageRequest, _options?: PromiseConfigurationOptions): Promise<CustomPageResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCustomPage(customPageRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     */
    public deleteCustomPageWithHttpInfo(customPageId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCustomPageWithHttpInfo(customPageId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     */
    public deleteCustomPage(customPageId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCustomPage(customPageId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Custom Pages owned by your account.
     * List Custom Pages
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCustomPagesWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedCustomPageList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCustomPagesWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Custom Pages owned by your account.
     * List Custom Pages
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCustomPages(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedCustomPageList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCustomPages(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [patchedCustomPageRequest]
     */
    public partialUpdateCustomPageWithHttpInfo(customPageId: number, patchedCustomPageRequest?: PatchedCustomPageRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCustomPageWithHttpInfo(customPageId, patchedCustomPageRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [patchedCustomPageRequest]
     */
    public partialUpdateCustomPage(customPageId: number, patchedCustomPageRequest?: PatchedCustomPageRequest, _options?: PromiseConfigurationOptions): Promise<CustomPageResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCustomPage(customPageId, patchedCustomPageRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCustomPageWithHttpInfo(customPageId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCustomPageWithHttpInfo(customPageId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCustomPage(customPageId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<CustomPageResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCustomPage(customPageId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param customPageRequest
     */
    public updateCustomPageWithHttpInfo(customPageId: number, customPageRequest: CustomPageRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCustomPageWithHttpInfo(customPageId, customPageRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param customPageRequest
     */
    public updateCustomPage(customPageId: number, customPageRequest: CustomPageRequest, _options?: PromiseConfigurationOptions): Promise<CustomPageResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCustomPage(customPageId, customPageRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDataStreamDataSourcesApi } from './ObservableAPI';

import { DataStreamDataSourcesApiRequestFactory, DataStreamDataSourcesApiResponseProcessor} from "../apis/DataStreamDataSourcesApi";
export class PromiseDataStreamDataSourcesApi {
    private api: ObservableDataStreamDataSourcesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamDataSourcesApiRequestFactory,
        responseProcessor?: DataStreamDataSourcesApiResponseProcessor
    ) {
        this.api = new ObservableDataStreamDataSourcesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * List all Data Sources.
     * List of Data Sources
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [slug] Filter by slug (case-insensitive, exact match).
     */
    public listDataSourcesWithHttpInfo(active?: boolean, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, slug?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedDataSourceList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDataSourcesWithHttpInfo(active, fields, name, ordering, page, pageSize, search, slug, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Data Sources.
     * List of Data Sources
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [slug] Filter by slug (case-insensitive, exact match).
     */
    public listDataSources(active?: boolean, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, slug?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedDataSourceList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDataSources(active, fields, name, ordering, page, pageSize, search, slug, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDataStreamStreamsApi } from './ObservableAPI';

import { DataStreamStreamsApiRequestFactory, DataStreamStreamsApiResponseProcessor} from "../apis/DataStreamStreamsApi";
export class PromiseDataStreamStreamsApi {
    private api: ObservableDataStreamStreamsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamStreamsApiRequestFactory,
        responseProcessor?: DataStreamStreamsApiResponseProcessor
    ) {
        this.api = new ObservableDataStreamStreamsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param dataStreamRequest
     */
    public createDataStreamWithHttpInfo(dataStreamRequest: DataStreamRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDataStreamWithHttpInfo(dataStreamRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param dataStreamRequest
     */
    public createDataStream(dataStreamRequest: DataStreamRequest, _options?: PromiseConfigurationOptions): Promise<DataStreamResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDataStream(dataStreamRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     */
    public deleteDataStreamWithHttpInfo(streamId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDataStreamWithHttpInfo(streamId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     */
    public deleteDataStream(streamId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDataStream(streamId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Data Streams owned by your account.
     * List Data Streams
     * @param [active] Filter by active status.
     * @param [createdGte] Filter by created date (greater than or equal).
     * @param [createdLte] Filter by created date (less than or equal).
     * @param [dataSetId] Filter by data set id (accepts comma-separated values).
     * @param [dataSource] Filter by data source (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDataStreamsWithHttpInfo(active?: boolean, createdGte?: Date, createdLte?: Date, dataSetId?: number, dataSource?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedDataStreamList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDataStreamsWithHttpInfo(active, createdGte, createdLte, dataSetId, dataSource, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Data Streams owned by your account.
     * List Data Streams
     * @param [active] Filter by active status.
     * @param [createdGte] Filter by created date (greater than or equal).
     * @param [createdLte] Filter by created date (less than or equal).
     * @param [dataSetId] Filter by data set id (accepts comma-separated values).
     * @param [dataSource] Filter by data source (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDataStreams(active?: boolean, createdGte?: Date, createdLte?: Date, dataSetId?: number, dataSource?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedDataStreamList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDataStreams(active, createdGte, createdLte, dataSetId, dataSource, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [patchedDataStreamRequest]
     */
    public partialUpdateDataStreamWithHttpInfo(streamId: number, patchedDataStreamRequest?: PatchedDataStreamRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDataStreamWithHttpInfo(streamId, patchedDataStreamRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [patchedDataStreamRequest]
     */
    public partialUpdateDataStream(streamId: number, patchedDataStreamRequest?: PatchedDataStreamRequest, _options?: PromiseConfigurationOptions): Promise<DataStreamResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDataStream(streamId, patchedDataStreamRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDataStreamWithHttpInfo(streamId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDataStreamWithHttpInfo(streamId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDataStream(streamId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<DataStreamResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDataStream(streamId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param dataStreamRequest
     */
    public updateDataStreamWithHttpInfo(streamId: number, dataStreamRequest: DataStreamRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDataStreamWithHttpInfo(streamId, dataStreamRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param dataStreamRequest
     */
    public updateDataStream(streamId: number, dataStreamRequest: DataStreamRequest, _options?: PromiseConfigurationOptions): Promise<DataStreamResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDataStream(streamId, dataStreamRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDataStreamTemplatesApi } from './ObservableAPI';

import { DataStreamTemplatesApiRequestFactory, DataStreamTemplatesApiResponseProcessor} from "../apis/DataStreamTemplatesApi";
export class PromiseDataStreamTemplatesApi {
    private api: ObservableDataStreamTemplatesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamTemplatesApiRequestFactory,
        responseProcessor?: DataStreamTemplatesApiResponseProcessor
    ) {
        this.api = new ObservableDataStreamTemplatesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param templateRequest
     */
    public createTemplateWithHttpInfo(templateRequest: TemplateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createTemplateWithHttpInfo(templateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param templateRequest
     */
    public createTemplate(templateRequest: TemplateRequest, _options?: PromiseConfigurationOptions): Promise<TemplateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createTemplate(templateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param templateId A unique integer value identifying the template.
     */
    public deleteTemplateWithHttpInfo(templateId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteTemplateWithHttpInfo(templateId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param templateId A unique integer value identifying the template.
     */
    public deleteTemplate(templateId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteTemplate(templateId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Templates owned by your account.
     * List Templates
     * @param [active] Filter by active status.
     * @param [createdAtGte] Filter by created date (greater than or equal).
     * @param [createdAtLte] Filter by created date (less than or equal).
     * @param [custom] Filter by custom status (true for custom templates, false for default templates).
     * @param [dataSet] Filter by data set (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listTemplatesWithHttpInfo(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, custom?: boolean, dataSet?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedTemplateList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listTemplatesWithHttpInfo(active, createdAtGte, createdAtLte, custom, dataSet, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Templates owned by your account.
     * List Templates
     * @param [active] Filter by active status.
     * @param [createdAtGte] Filter by created date (greater than or equal).
     * @param [createdAtLte] Filter by created date (less than or equal).
     * @param [custom] Filter by custom status (true for custom templates, false for default templates).
     * @param [dataSet] Filter by data set (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listTemplates(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, custom?: boolean, dataSet?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedTemplateList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listTemplates(active, createdAtGte, createdAtLte, custom, dataSet, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param templateId A unique integer value identifying the template.
     * @param [patchedTemplateRequest]
     */
    public partialUpdateTemplateWithHttpInfo(templateId: number, patchedTemplateRequest?: PatchedTemplateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateTemplateWithHttpInfo(templateId, patchedTemplateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param templateId A unique integer value identifying the template.
     * @param [patchedTemplateRequest]
     */
    public partialUpdateTemplate(templateId: number, patchedTemplateRequest?: PatchedTemplateRequest, _options?: PromiseConfigurationOptions): Promise<TemplateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateTemplate(templateId, patchedTemplateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param templateId A unique integer value identifying the template.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveTemplateWithHttpInfo(templateId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveTemplateWithHttpInfo(templateId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param templateId A unique integer value identifying the template.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveTemplate(templateId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<TemplateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveTemplate(templateId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param templateId A unique integer value identifying the template.
     * @param templateRequest
     */
    public updateTemplateWithHttpInfo(templateId: number, templateRequest: TemplateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateTemplateWithHttpInfo(templateId, templateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param templateId A unique integer value identifying the template.
     * @param templateRequest
     */
    public updateTemplate(templateId: number, templateRequest: TemplateRequest, _options?: PromiseConfigurationOptions): Promise<TemplateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateTemplate(templateId, templateRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDigitalCertificatesCertificateRevocationListsApi } from './ObservableAPI';

import { DigitalCertificatesCertificateRevocationListsApiRequestFactory, DigitalCertificatesCertificateRevocationListsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateRevocationListsApi";
export class PromiseDigitalCertificatesCertificateRevocationListsApi {
    private api: ObservableDigitalCertificatesCertificateRevocationListsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificateRevocationListsApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificateRevocationListsApiResponseProcessor
    ) {
        this.api = new ObservableDigitalCertificatesCertificateRevocationListsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param certificateRevocationList
     */
    public createCertificateRevocationListWithHttpInfo(certificateRevocationList: CertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificateRevocationListWithHttpInfo(certificateRevocationList, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param certificateRevocationList
     */
    public createCertificateRevocationList(certificateRevocationList: CertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<CertificateRevocationListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificateRevocationList(certificateRevocationList, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param crlId The unique identifier of the certificate revocation list
     */
    public deleteCertificateRevocationListWithHttpInfo(crlId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCertificateRevocationListWithHttpInfo(crlId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param crlId The unique identifier of the certificate revocation list
     */
    public deleteCertificateRevocationList(crlId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCertificateRevocationList(crlId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all certificate revocation lists (CRL) owned by your account.
     * List certificate revocation lists (CRL)
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by CRL ID (accepts comma-separated values).
     * @param [issuer] Filter by issuer (case-insensitive, partial match).
     * @param [lastModified] Filter by exact last modified date and time.
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [lastUpdate] Filter by exact last update date and time.
     * @param [lastUpdateGte] Filter by last update date (greater than or equal).
     * @param [lastUpdateLte] Filter by last update date (less than or equal).
     * @param [name] Filter by CRL name (case-insensitive, partial match).
     * @param [nextUpdate] Filter by exact next update date and time.
     * @param [nextUpdateGte] Filter by next update date (greater than or equal).
     * @param [nextUpdateLte] Filter by next update date (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCertificateRevocationListsWithHttpInfo(fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, lastUpdate?: Date, lastUpdateGte?: Date, lastUpdateLte?: Date, name?: string, nextUpdate?: Date, nextUpdateGte?: Date, nextUpdateLte?: Date, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedCertificateRevocationList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCertificateRevocationListsWithHttpInfo(fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, lastUpdate, lastUpdateGte, lastUpdateLte, name, nextUpdate, nextUpdateGte, nextUpdateLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all certificate revocation lists (CRL) owned by your account.
     * List certificate revocation lists (CRL)
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by CRL ID (accepts comma-separated values).
     * @param [issuer] Filter by issuer (case-insensitive, partial match).
     * @param [lastModified] Filter by exact last modified date and time.
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [lastUpdate] Filter by exact last update date and time.
     * @param [lastUpdateGte] Filter by last update date (greater than or equal).
     * @param [lastUpdateLte] Filter by last update date (less than or equal).
     * @param [name] Filter by CRL name (case-insensitive, partial match).
     * @param [nextUpdate] Filter by exact next update date and time.
     * @param [nextUpdateGte] Filter by next update date (greater than or equal).
     * @param [nextUpdateLte] Filter by next update date (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listCertificateRevocationLists(fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, lastUpdate?: Date, lastUpdateGte?: Date, lastUpdateLte?: Date, name?: string, nextUpdate?: Date, nextUpdateGte?: Date, nextUpdateLte?: Date, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedCertificateRevocationList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCertificateRevocationLists(fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, lastUpdate, lastUpdateGte, lastUpdateLte, name, nextUpdate, nextUpdateGte, nextUpdateLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [patchedCertificateRevocationList]
     */
    public partialUpdateCertificateRevocationListWithHttpInfo(crlId: number, patchedCertificateRevocationList?: PatchedCertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCertificateRevocationListWithHttpInfo(crlId, patchedCertificateRevocationList, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [patchedCertificateRevocationList]
     */
    public partialUpdateCertificateRevocationList(crlId: number, patchedCertificateRevocationList?: PatchedCertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<CertificateRevocationListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCertificateRevocationList(crlId, patchedCertificateRevocationList, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateRevocationListWithHttpInfo(crlId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCertificateRevocationListWithHttpInfo(crlId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateRevocationList(crlId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<CertificateRevocationListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCertificateRevocationList(crlId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param certificateRevocationList
     */
    public updateCertificateRevocationListWithHttpInfo(crlId: number, certificateRevocationList: CertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCertificateRevocationListWithHttpInfo(crlId, certificateRevocationList, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param certificateRevocationList
     */
    public updateCertificateRevocationList(crlId: number, certificateRevocationList: CertificateRevocationList, _options?: PromiseConfigurationOptions): Promise<CertificateRevocationListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCertificateRevocationList(crlId, certificateRevocationList, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDigitalCertificatesCertificateSigningRequestsApi } from './ObservableAPI';

import { DigitalCertificatesCertificateSigningRequestsApiRequestFactory, DigitalCertificatesCertificateSigningRequestsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateSigningRequestsApi";
export class PromiseDigitalCertificatesCertificateSigningRequestsApi {
    private api: ObservableDigitalCertificatesCertificateSigningRequestsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificateSigningRequestsApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificateSigningRequestsApiResponseProcessor
    ) {
        this.api = new ObservableDigitalCertificatesCertificateSigningRequestsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param certificateSigningRequest
     */
    public createCertificateSigningRequestWithHttpInfo(certificateSigningRequest: CertificateSigningRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificateSigningRequestWithHttpInfo(certificateSigningRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param certificateSigningRequest
     */
    public createCertificateSigningRequest(certificateSigningRequest: CertificateSigningRequest, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificateSigningRequest(certificateSigningRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDigitalCertificatesCertificatesApi } from './ObservableAPI';

import { DigitalCertificatesCertificatesApiRequestFactory, DigitalCertificatesCertificatesApiResponseProcessor} from "../apis/DigitalCertificatesCertificatesApi";
export class PromiseDigitalCertificatesCertificatesApi {
    private api: ObservableDigitalCertificatesCertificatesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificatesApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificatesApiResponseProcessor
    ) {
        this.api = new ObservableDigitalCertificatesCertificatesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param certificate
     */
    public createCertificateWithHttpInfo(certificate: Certificate, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificateWithHttpInfo(certificate, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param certificate
     */
    public createCertificate(certificate: Certificate, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createCertificate(certificate, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param certificateId The unique identifier of the certificate
     */
    public deleteCertificateWithHttpInfo(certificateId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCertificateWithHttpInfo(certificateId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param certificateId The unique identifier of the certificate
     */
    public deleteCertificate(certificateId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteCertificate(certificateId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all certificates owned by your account.
     * List certificates
     * @param [certificateType] Filter by certificate type (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by certificate ID (accepts comma-separated values).
     * @param [issuer] Filter by issuer (case-insensitive, partial match).
     * @param [lastModified] Filter by exact last modified date and time.
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [managed] Filter by managed status.
     * @param [name] Filter by certificate name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [renewedAt] Filter by exact renewed date and time.
     * @param [renewedAtGte] Filter by renewed date (greater than or equal).
     * @param [renewedAtLte] Filter by renewed date (less than or equal).
     * @param [search] A search term.
     */
    public listCertificatesWithHttpInfo(certificateType?: string, fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, managed?: boolean, name?: string, ordering?: string, page?: number, pageSize?: number, renewedAt?: Date, renewedAtGte?: Date, renewedAtLte?: Date, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedCertificateList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCertificatesWithHttpInfo(certificateType, fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, managed, name, ordering, page, pageSize, renewedAt, renewedAtGte, renewedAtLte, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all certificates owned by your account.
     * List certificates
     * @param [certificateType] Filter by certificate type (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by certificate ID (accepts comma-separated values).
     * @param [issuer] Filter by issuer (case-insensitive, partial match).
     * @param [lastModified] Filter by exact last modified date and time.
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [managed] Filter by managed status.
     * @param [name] Filter by certificate name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [renewedAt] Filter by exact renewed date and time.
     * @param [renewedAtGte] Filter by renewed date (greater than or equal).
     * @param [renewedAtLte] Filter by renewed date (less than or equal).
     * @param [search] A search term.
     */
    public listCertificates(certificateType?: string, fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, managed?: boolean, name?: string, ordering?: string, page?: number, pageSize?: number, renewedAt?: Date, renewedAtGte?: Date, renewedAtLte?: Date, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedCertificateList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listCertificates(certificateType, fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, managed, name, ordering, page, pageSize, renewedAt, renewedAtGte, renewedAtLte, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [patchedCertificate]
     */
    public partialUpdateCertificateWithHttpInfo(certificateId: number, patchedCertificate?: PatchedCertificate, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCertificateWithHttpInfo(certificateId, patchedCertificate, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [patchedCertificate]
     */
    public partialUpdateCertificate(certificateId: number, patchedCertificate?: PatchedCertificate, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateCertificate(certificateId, patchedCertificate, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateWithHttpInfo(certificateId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCertificateWithHttpInfo(certificateId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificate(certificateId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveCertificate(certificateId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param certificate
     */
    public updateCertificateWithHttpInfo(certificateId: number, certificate: Certificate, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCertificateWithHttpInfo(certificateId, certificate, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param certificate
     */
    public updateCertificate(certificateId: number, certificate: Certificate, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateCertificate(certificateId, certificate, observableOptions);
        return result.toPromise();
    }


}



import { ObservableDigitalCertificatesRequestACertificateApi } from './ObservableAPI';

import { DigitalCertificatesRequestACertificateApiRequestFactory, DigitalCertificatesRequestACertificateApiResponseProcessor} from "../apis/DigitalCertificatesRequestACertificateApi";
export class PromiseDigitalCertificatesRequestACertificateApi {
    private api: ObservableDigitalCertificatesRequestACertificateApi

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesRequestACertificateApiRequestFactory,
        responseProcessor?: DigitalCertificatesRequestACertificateApiResponseProcessor
    ) {
        this.api = new ObservableDigitalCertificatesRequestACertificateApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param certificateRequest
     */
    public requestCertificateWithHttpInfo(certificateRequest: CertificateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.requestCertificateWithHttpInfo(certificateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param certificateRequest
     */
    public requestCertificate(certificateRequest: CertificateRequest, _options?: PromiseConfigurationOptions): Promise<CertificateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.requestCertificate(certificateRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableEdgeDNSDNSSECApi } from './ObservableAPI';

import { EdgeDNSDNSSECApiRequestFactory, EdgeDNSDNSSECApiResponseProcessor} from "../apis/EdgeDNSDNSSECApi";
export class PromiseEdgeDNSDNSSECApi {
    private api: ObservableEdgeDNSDNSSECApi

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSDNSSECApiRequestFactory,
        responseProcessor?: EdgeDNSDNSSECApiResponseProcessor
    ) {
        this.api = new ObservableEdgeDNSDNSSECApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedDNSSECRequest]
     */
    public partialUpdateDnssecWithHttpInfo(zoneId: number, patchedDNSSECRequest?: PatchedDNSSECRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnssecWithHttpInfo(zoneId, patchedDNSSECRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedDNSSECRequest]
     */
    public partialUpdateDnssec(zoneId: number, patchedDNSSECRequest?: PatchedDNSSECRequest, _options?: PromiseConfigurationOptions): Promise<DNSSECResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnssec(zoneId, patchedDNSSECRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnssecWithHttpInfo(zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnssecWithHttpInfo(zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnssec(zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<DNSSECResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnssec(zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param dNSSECRequest
     */
    public updateDnssecWithHttpInfo(zoneId: number, dNSSECRequest: DNSSECRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnssecWithHttpInfo(zoneId, dNSSECRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param dNSSECRequest
     */
    public updateDnssec(zoneId: number, dNSSECRequest: DNSSECRequest, _options?: PromiseConfigurationOptions): Promise<DNSSECResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnssec(zoneId, dNSSECRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableEdgeDNSRecordsApi } from './ObservableAPI';

import { EdgeDNSRecordsApiRequestFactory, EdgeDNSRecordsApiResponseProcessor} from "../apis/EdgeDNSRecordsApi";
export class PromiseEdgeDNSRecordsApi {
    private api: ObservableEdgeDNSRecordsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSRecordsApiRequestFactory,
        responseProcessor?: EdgeDNSRecordsApiResponseProcessor
    ) {
        this.api = new ObservableEdgeDNSRecordsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public createDnsRecordWithHttpInfo(zoneId: number, recordRequest: RecordRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDnsRecordWithHttpInfo(zoneId, recordRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public createDnsRecord(zoneId: number, recordRequest: RecordRequest, _options?: PromiseConfigurationOptions): Promise<RecordResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDnsRecord(zoneId, recordRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsRecordWithHttpInfo(recordId: number, zoneId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDnsRecordWithHttpInfo(recordId, zoneId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsRecord(recordId: number, zoneId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDnsRecord(recordId, zoneId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all DNS Records from a DNS Zone owned by your account.
     * List DNS Records
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDnsRecordsWithHttpInfo(zoneId: number, fields?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedRecordList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDnsRecordsWithHttpInfo(zoneId, fields, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all DNS Records from a DNS Zone owned by your account.
     * List DNS Records
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDnsRecords(zoneId: number, fields?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedRecordList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDnsRecords(zoneId, fields, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedRecordRequest]
     */
    public partialUpdateDnsRecordWithHttpInfo(recordId: number, zoneId: number, patchedRecordRequest?: PatchedRecordRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnsRecordWithHttpInfo(recordId, zoneId, patchedRecordRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedRecordRequest]
     */
    public partialUpdateDnsRecord(recordId: number, zoneId: number, patchedRecordRequest?: PatchedRecordRequest, _options?: PromiseConfigurationOptions): Promise<RecordResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnsRecord(recordId, zoneId, patchedRecordRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsRecordWithHttpInfo(recordId: number, zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnsRecordWithHttpInfo(recordId, zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsRecord(recordId: number, zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<RecordResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnsRecord(recordId, zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public updateDnsRecordWithHttpInfo(recordId: number, zoneId: number, recordRequest: RecordRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnsRecordWithHttpInfo(recordId, zoneId, recordRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public updateDnsRecord(recordId: number, zoneId: number, recordRequest: RecordRequest, _options?: PromiseConfigurationOptions): Promise<RecordResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnsRecord(recordId, zoneId, recordRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableEdgeDNSZonesApi } from './ObservableAPI';

import { EdgeDNSZonesApiRequestFactory, EdgeDNSZonesApiResponseProcessor} from "../apis/EdgeDNSZonesApi";
export class PromiseEdgeDNSZonesApi {
    private api: ObservableEdgeDNSZonesApi

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSZonesApiRequestFactory,
        responseProcessor?: EdgeDNSZonesApiResponseProcessor
    ) {
        this.api = new ObservableEdgeDNSZonesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param zoneRequest
     */
    public createDnsZoneWithHttpInfo(zoneRequest: ZoneRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDnsZoneWithHttpInfo(zoneRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param zoneRequest
     */
    public createDnsZone(zoneRequest: ZoneRequest, _options?: PromiseConfigurationOptions): Promise<ZoneResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDnsZone(zoneRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsZoneWithHttpInfo(zoneId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDnsZoneWithHttpInfo(zoneId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsZone(zoneId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDnsZone(zoneId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all DNS Zones owned by your account.
     * List DNS Zones
     * @param [active] Filter by active status.
     * @param [domain] Filter by domain (exact match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [name] Filter by name (exact match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDnsZonesWithHttpInfo(active?: boolean, domain?: string, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedZoneList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDnsZonesWithHttpInfo(active, domain, fields, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all DNS Zones owned by your account.
     * List DNS Zones
     * @param [active] Filter by active status.
     * @param [domain] Filter by domain (exact match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [name] Filter by name (exact match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listDnsZones(active?: boolean, domain?: string, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedZoneList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDnsZones(active, domain, fields, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedUpdateZoneRequest]
     */
    public partialUpdateDnsZoneWithHttpInfo(zoneId: number, patchedUpdateZoneRequest?: PatchedUpdateZoneRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnsZoneWithHttpInfo(zoneId, patchedUpdateZoneRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedUpdateZoneRequest]
     */
    public partialUpdateDnsZone(zoneId: number, patchedUpdateZoneRequest?: PatchedUpdateZoneRequest, _options?: PromiseConfigurationOptions): Promise<ZoneResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateDnsZone(zoneId, patchedUpdateZoneRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsZoneWithHttpInfo(zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnsZoneWithHttpInfo(zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsZone(zoneId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<ZoneResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDnsZone(zoneId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param updateZoneRequest
     */
    public updateDnsZoneWithHttpInfo(zoneId: number, updateZoneRequest: UpdateZoneRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnsZoneWithHttpInfo(zoneId, updateZoneRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param updateZoneRequest
     */
    public updateDnsZone(zoneId: number, updateZoneRequest: UpdateZoneRequest, _options?: PromiseConfigurationOptions): Promise<ZoneResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateDnsZone(zoneId, updateZoneRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableFirewallsApi } from './ObservableAPI';

import { FirewallsApiRequestFactory, FirewallsApiResponseProcessor} from "../apis/FirewallsApi";
export class PromiseFirewallsApi {
    private api: ObservableFirewallsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsApiRequestFactory,
        responseProcessor?: FirewallsApiResponseProcessor
    ) {
        this.api = new ObservableFirewallsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param cloneFirewallRequest
     */
    public cloneFirewallWithHttpInfo(firewallId: number, cloneFirewallRequest: CloneFirewallRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneFirewallWithHttpInfo(firewallId, cloneFirewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param cloneFirewallRequest
     */
    public cloneFirewall(firewallId: number, cloneFirewallRequest: CloneFirewallRequest, _options?: PromiseConfigurationOptions): Promise<FirewallResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneFirewall(firewallId, cloneFirewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param firewallRequest
     */
    public createFirewallWithHttpInfo(firewallRequest: FirewallRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewallWithHttpInfo(firewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param firewallRequest
     */
    public createFirewall(firewallRequest: FirewallRequest, _options?: PromiseConfigurationOptions): Promise<FirewallResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewall(firewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     */
    public deleteFirewallWithHttpInfo(firewallId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewallWithHttpInfo(firewallId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     */
    public deleteFirewall(firewallId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewall(firewallId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Firewalls owned by your account.
     * List Firewalls
     * @param [active] Filter by active status.
     * @param [debug] Filter by debug rules status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewallsWithHttpInfo(active?: boolean, debug?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedFirewallList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewallsWithHttpInfo(active, debug, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Firewalls owned by your account.
     * List Firewalls
     * @param [active] Filter by active status.
     * @param [debug] Filter by debug rules status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewalls(active?: boolean, debug?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedFirewallList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewalls(active, debug, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [patchedFirewallRequest]
     */
    public partialUpdateFirewallWithHttpInfo(firewallId: number, patchedFirewallRequest?: PatchedFirewallRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewallWithHttpInfo(firewallId, patchedFirewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [patchedFirewallRequest]
     */
    public partialUpdateFirewall(firewallId: number, patchedFirewallRequest?: PatchedFirewallRequest, _options?: PromiseConfigurationOptions): Promise<FirewallResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewall(firewallId, patchedFirewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallWithHttpInfo(firewallId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewallWithHttpInfo(firewallId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewall(firewallId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<FirewallResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewall(firewallId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRequest
     */
    public updateFirewallWithHttpInfo(firewallId: number, firewallRequest: FirewallRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewallWithHttpInfo(firewallId, firewallRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRequest
     */
    public updateFirewall(firewallId: number, firewallRequest: FirewallRequest, _options?: PromiseConfigurationOptions): Promise<FirewallResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewall(firewallId, firewallRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableFirewallsFunctionApi } from './ObservableAPI';

import { FirewallsFunctionApiRequestFactory, FirewallsFunctionApiResponseProcessor} from "../apis/FirewallsFunctionApi";
export class PromiseFirewallsFunctionApi {
    private api: ObservableFirewallsFunctionApi

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsFunctionApiRequestFactory,
        responseProcessor?: FirewallsFunctionApiResponseProcessor
    ) {
        this.api = new ObservableFirewallsFunctionApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallFunctionInstanceRequest
     */
    public createFirewallFunctionWithHttpInfo(firewallId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewallFunctionWithHttpInfo(firewallId, firewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallFunctionInstanceRequest
     */
    public createFirewallFunction(firewallId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewallFunction(firewallId, firewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewallFunctionWithHttpInfo(firewallId, functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteFirewallFunction(firewallId: number, functionId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewallFunction(firewallId, functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Function Instances for a specific Firewall owned by your account.
     * List Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewallFunctionWithHttpInfo(firewallId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedFirewallFunctionInstanceList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewallFunctionWithHttpInfo(firewallId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Function Instances for a specific Firewall owned by your account.
     * List Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewallFunction(firewallId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedFirewallFunctionInstanceList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewallFunction(firewallId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFirewallFunctionInstanceRequest]
     */
    public partialUpdateFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, patchedFirewallFunctionInstanceRequest?: PatchedFirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewallFunctionWithHttpInfo(firewallId, functionId, patchedFirewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFirewallFunctionInstanceRequest]
     */
    public partialUpdateFirewallFunction(firewallId: number, functionId: number, patchedFirewallFunctionInstanceRequest?: PatchedFirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewallFunction(firewallId, functionId, patchedFirewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewallFunctionWithHttpInfo(firewallId, functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallFunction(firewallId: number, functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewallFunction(firewallId, functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param firewallFunctionInstanceRequest
     */
    public updateFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewallFunctionWithHttpInfo(firewallId, functionId, firewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param firewallFunctionInstanceRequest
     */
    public updateFirewallFunction(firewallId: number, functionId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: PromiseConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewallFunction(firewallId, functionId, firewallFunctionInstanceRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableFirewallsRulesEngineApi } from './ObservableAPI';

import { FirewallsRulesEngineApiRequestFactory, FirewallsRulesEngineApiResponseProcessor} from "../apis/FirewallsRulesEngineApi";
export class PromiseFirewallsRulesEngineApi {
    private api: ObservableFirewallsRulesEngineApi

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsRulesEngineApiRequestFactory,
        responseProcessor?: FirewallsRulesEngineApiResponseProcessor
    ) {
        this.api = new ObservableFirewallsRulesEngineApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleRequest
     */
    public createFirewallRuleWithHttpInfo(firewallId: number, firewallRuleRequest: FirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewallRuleWithHttpInfo(firewallId, firewallRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleRequest
     */
    public createFirewallRule(firewallId: number, firewallRuleRequest: FirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<FirewallRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFirewallRule(firewallId, firewallRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewallRuleWithHttpInfo(firewallId, requestRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteFirewallRule(firewallId: number, requestRuleId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFirewallRule(firewallId, requestRuleId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Firewall owned by your account.
     * List Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewallRulesWithHttpInfo(firewallId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedFirewallRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewallRulesWithHttpInfo(firewallId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Rules for a specific Firewall owned by your account.
     * List Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [orderGte] Filter by order (greater than or equal).
     * @param [orderLte] Filter by order (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listFirewallRules(firewallId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedFirewallRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFirewallRules(firewallId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public orderFirewallRulesWithHttpInfo(firewallId: number, firewallRuleEngineOrderRequest: FirewallRuleEngineOrderRequest, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedFirewallRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.orderFirewallRulesWithHttpInfo(firewallId, firewallRuleEngineOrderRequest, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public orderFirewallRules(firewallId: number, firewallRuleEngineOrderRequest: FirewallRuleEngineOrderRequest, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedFirewallRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.orderFirewallRules(firewallId, firewallRuleEngineOrderRequest, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedFirewallRuleRequest]
     */
    public partialUpdateFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, patchedFirewallRuleRequest?: PatchedFirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewallRuleWithHttpInfo(firewallId, requestRuleId, patchedFirewallRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedFirewallRuleRequest]
     */
    public partialUpdateFirewallRule(firewallId: number, requestRuleId: number, patchedFirewallRuleRequest?: PatchedFirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<FirewallRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFirewallRule(firewallId, requestRuleId, patchedFirewallRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewallRuleWithHttpInfo(firewallId, requestRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallRule(firewallId: number, requestRuleId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<FirewallRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFirewallRule(firewallId, requestRuleId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param firewallRuleRequest
     */
    public updateFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, firewallRuleRequest: FirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewallRuleWithHttpInfo(firewallId, requestRuleId, firewallRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param firewallRuleRequest
     */
    public updateFirewallRule(firewallId: number, requestRuleId: number, firewallRuleRequest: FirewallRuleRequest, _options?: PromiseConfigurationOptions): Promise<FirewallRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFirewallRule(firewallId, requestRuleId, firewallRuleRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableFunctionsApi } from './ObservableAPI';

import { FunctionsApiRequestFactory, FunctionsApiResponseProcessor} from "../apis/FunctionsApi";
export class PromiseFunctionsApi {
    private api: ObservableFunctionsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionsApiRequestFactory,
        responseProcessor?: FunctionsApiResponseProcessor
    ) {
        this.api = new ObservableFunctionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param functionsRequest
     */
    public createFunctionWithHttpInfo(functionsRequest: FunctionsRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFunctionWithHttpInfo(functionsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param functionsRequest
     */
    public createFunction(functionsRequest: FunctionsRequest, _options?: PromiseConfigurationOptions): Promise<FunctionResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createFunction(functionsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param functionId A unique integer value identifying the function.
     */
    public deleteFunctionWithHttpInfo(functionId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFunctionWithHttpInfo(functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param functionId A unique integer value identifying the function.
     */
    public deleteFunction(functionId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteFunction(functionId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Functions owned by your account.
     * List Functions
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [languageIn] Filter by language (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [runtimeEnvironmentIn] Filter by runtime environment (accepts comma-separated values).
     * @param [search] A search term.
     */
    public listFunctionsWithHttpInfo(active?: boolean, fields?: string, id?: number, languageIn?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, runtimeEnvironmentIn?: string, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedEdgeFunctionList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFunctionsWithHttpInfo(active, fields, id, languageIn, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, runtimeEnvironmentIn, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Functions owned by your account.
     * List Functions
     * @param [active] Filter by active status.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [languageIn] Filter by language (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [runtimeEnvironmentIn] Filter by runtime environment (accepts comma-separated values).
     * @param [search] A search term.
     */
    public listFunctions(active?: boolean, fields?: string, id?: number, languageIn?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, runtimeEnvironmentIn?: string, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedEdgeFunctionList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listFunctions(active, fields, id, languageIn, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, runtimeEnvironmentIn, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param functionId A unique integer value identifying the function.
     * @param [patchedFunctionsRequest]
     */
    public partialUpdateFunctionWithHttpInfo(functionId: number, patchedFunctionsRequest?: PatchedFunctionsRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFunctionWithHttpInfo(functionId, patchedFunctionsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param functionId A unique integer value identifying the function.
     * @param [patchedFunctionsRequest]
     */
    public partialUpdateFunction(functionId: number, patchedFunctionsRequest?: PatchedFunctionsRequest, _options?: PromiseConfigurationOptions): Promise<FunctionResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateFunction(functionId, patchedFunctionsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param functionId A unique integer value identifying the function.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFunctionWithHttpInfo(functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFunctionWithHttpInfo(functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param functionId A unique integer value identifying the function.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFunction(functionId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<FunctionResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveFunction(functionId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param functionId A unique integer value identifying the function.
     * @param functionsRequest
     */
    public updateFunctionWithHttpInfo(functionId: number, functionsRequest: FunctionsRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFunctionWithHttpInfo(functionId, functionsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param functionId A unique integer value identifying the function.
     * @param functionsRequest
     */
    public updateFunction(functionId: number, functionsRequest: FunctionsRequest, _options?: PromiseConfigurationOptions): Promise<FunctionResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateFunction(functionId, functionsRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableNetworkListsApi } from './ObservableAPI';

import { NetworkListsApiRequestFactory, NetworkListsApiResponseProcessor} from "../apis/NetworkListsApi";
export class PromiseNetworkListsApi {
    private api: ObservableNetworkListsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: NetworkListsApiRequestFactory,
        responseProcessor?: NetworkListsApiResponseProcessor
    ) {
        this.api = new ObservableNetworkListsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param networkListRequest
     */
    public createNetworkListWithHttpInfo(networkListRequest: NetworkListRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createNetworkListWithHttpInfo(networkListRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param networkListRequest
     */
    public createNetworkList(networkListRequest: NetworkListRequest, _options?: PromiseConfigurationOptions): Promise<NetworkListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createNetworkList(networkListRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param networkListId A unique integer value identifying the network list.
     */
    public deleteNetworkListWithHttpInfo(networkListId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteNetworkListWithHttpInfo(networkListId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param networkListId A unique integer value identifying the network list.
     */
    public deleteNetworkList(networkListId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteNetworkList(networkListId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Network Lists owned by your account.
     * List Network Lists
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [listTypeIn] Filter by list type (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listNetworkListsWithHttpInfo(fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, listTypeIn?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedNetworkListSummaryList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listNetworkListsWithHttpInfo(fields, id, lastEditor, lastModifiedGte, lastModifiedLte, listTypeIn, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Network Lists owned by your account.
     * List Network Lists
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [listTypeIn] Filter by list type (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listNetworkLists(fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, listTypeIn?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedNetworkListSummaryList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listNetworkLists(fields, id, lastEditor, lastModifiedGte, lastModifiedLte, listTypeIn, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public listOriginShieldIpsWithHttpInfo(fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<NetworkListOriginShieldIPsResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listOriginShieldIpsWithHttpInfo(fields, observableOptions);
        return result.toPromise();
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public listOriginShieldIps(fields?: string, _options?: PromiseConfigurationOptions): Promise<NetworkListOriginShieldIPsResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listOriginShieldIps(fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [patchedNetworkListRequest]
     */
    public partialUpdateNetworkListWithHttpInfo(networkListId: number, patchedNetworkListRequest?: PatchedNetworkListRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateNetworkListWithHttpInfo(networkListId, patchedNetworkListRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [patchedNetworkListRequest]
     */
    public partialUpdateNetworkList(networkListId: number, patchedNetworkListRequest?: PatchedNetworkListRequest, _options?: PromiseConfigurationOptions): Promise<NetworkListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateNetworkList(networkListId, patchedNetworkListRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ipv4] Filter by IPv4. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * @param [ipv6] Filter by IPv6. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     */
    public retrieveNetworkListWithHttpInfo(networkListId: number, fields?: string, ipv4?: boolean, ipv6?: boolean, _options?: PromiseConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveNetworkListWithHttpInfo(networkListId, fields, ipv4, ipv6, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ipv4] Filter by IPv4. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * @param [ipv6] Filter by IPv6. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     */
    public retrieveNetworkList(networkListId: number, fields?: string, ipv4?: boolean, ipv6?: boolean, _options?: PromiseConfigurationOptions): Promise<NetworkListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveNetworkList(networkListId, fields, ipv4, ipv6, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param networkListRequest
     */
    public updateNetworkListWithHttpInfo(networkListId: number, networkListRequest: NetworkListRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateNetworkListWithHttpInfo(networkListId, networkListRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param networkListRequest
     */
    public updateNetworkList(networkListId: number, networkListRequest: NetworkListRequest, _options?: PromiseConfigurationOptions): Promise<NetworkListResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateNetworkList(networkListId, networkListRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservablePurgeApi } from './ObservableAPI';

import { PurgeApiRequestFactory, PurgeApiResponseProcessor} from "../apis/PurgeApi";
export class PromisePurgeApi {
    private api: ObservablePurgeApi

    public constructor(
        configuration: Configuration,
        requestFactory?: PurgeApiRequestFactory,
        responseProcessor?: PurgeApiResponseProcessor
    ) {
        this.api = new ObservablePurgeApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param purgeType type of purge: URL, Wildcard or Cachekey
     * @param purgeRequest
     */
    public createPurgeRequestWithHttpInfo(purgeType: 'cachekey' | 'url' | 'wildcard', purgeRequest: PurgeRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PurgeResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createPurgeRequestWithHttpInfo(purgeType, purgeRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param purgeType type of purge: URL, Wildcard or Cachekey
     * @param purgeRequest
     */
    public createPurgeRequest(purgeType: 'cachekey' | 'url' | 'wildcard', purgeRequest: PurgeRequest, _options?: PromiseConfigurationOptions): Promise<PurgeResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createPurgeRequest(purgeType, purgeRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableSQLDatabaseApi } from './ObservableAPI';

import { SQLDatabaseApiRequestFactory, SQLDatabaseApiResponseProcessor} from "../apis/SQLDatabaseApi";
export class PromiseSQLDatabaseApi {
    private api: ObservableSQLDatabaseApi

    public constructor(
        configuration: Configuration,
        requestFactory?: SQLDatabaseApiRequestFactory,
        responseProcessor?: SQLDatabaseApiResponseProcessor
    ) {
        this.api = new ObservableSQLDatabaseApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param databaseRequest
     */
    public createDatabaseWithHttpInfo(databaseRequest: DatabaseRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DatabaseDetailResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDatabaseWithHttpInfo(databaseRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param databaseRequest
     */
    public createDatabase(databaseRequest: DatabaseRequest, _options?: PromiseConfigurationOptions): Promise<DatabaseDetailResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createDatabase(databaseRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param databaseId A unique integer value identifying this database.
     */
    public deleteDatabaseWithHttpInfo(databaseId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDatabaseWithHttpInfo(databaseId, observableOptions);
        return result.toPromise();
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param databaseId A unique integer value identifying this database.
     */
    public deleteDatabase(databaseId: number, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteDatabase(databaseId, observableOptions);
        return result.toPromise();
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param databaseId A unique integer value identifying this database.
     * @param sQLStatementsRequest
     */
    public executeQueryWithHttpInfo(databaseId: number, sQLStatementsRequest: SQLStatementsRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<SQLResultResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.executeQueryWithHttpInfo(databaseId, sQLStatementsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param databaseId A unique integer value identifying this database.
     * @param sQLStatementsRequest
     */
    public executeQuery(databaseId: number, sQLStatementsRequest: SQLStatementsRequest, _options?: PromiseConfigurationOptions): Promise<SQLResultResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.executeQuery(databaseId, sQLStatementsRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * List all databases owned by your account.
     * List databases
     * @param [active] Filter by active status.
     * @param [createdAtGte] Filter by created_at (greater than or equal).
     * @param [createdAtLte] Filter by created_at (less than or equal).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [status] Filter by status (accepts comma-separated values).
     * @param [updatedAtGte] Filter by updated_at (greater than or equal).
     * @param [updatedAtLte] Filter by updated_at (less than or equal).
     */
    public listDatabasesWithHttpInfo(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, fields?: string, id?: number, lastEditor?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, updatedAtGte?: Date, updatedAtLte?: Date, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedDatabaseDetailList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDatabasesWithHttpInfo(active, createdAtGte, createdAtLte, fields, id, lastEditor, name, ordering, page, pageSize, search, status, updatedAtGte, updatedAtLte, observableOptions);
        return result.toPromise();
    }

    /**
     * List all databases owned by your account.
     * List databases
     * @param [active] Filter by active status.
     * @param [createdAtGte] Filter by created_at (greater than or equal).
     * @param [createdAtLte] Filter by created_at (less than or equal).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [status] Filter by status (accepts comma-separated values).
     * @param [updatedAtGte] Filter by updated_at (greater than or equal).
     * @param [updatedAtLte] Filter by updated_at (less than or equal).
     */
    public listDatabases(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, fields?: string, id?: number, lastEditor?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, updatedAtGte?: Date, updatedAtLte?: Date, _options?: PromiseConfigurationOptions): Promise<PaginatedDatabaseDetailList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listDatabases(active, createdAtGte, createdAtLte, fields, id, lastEditor, name, ordering, page, pageSize, search, status, updatedAtGte, updatedAtLte, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param databaseId A unique integer value identifying this database.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDatabaseWithHttpInfo(databaseId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DatabaseDetailResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDatabaseWithHttpInfo(databaseId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param databaseId A unique integer value identifying this database.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDatabase(databaseId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<DatabaseDetailResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveDatabase(databaseId, fields, observableOptions);
        return result.toPromise();
    }


}



import { ObservableStorageBucketsApi } from './ObservableAPI';

import { StorageBucketsApiRequestFactory, StorageBucketsApiResponseProcessor} from "../apis/StorageBucketsApi";
export class PromiseStorageBucketsApi {
    private api: ObservableStorageBucketsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: StorageBucketsApiRequestFactory,
        responseProcessor?: StorageBucketsApiResponseProcessor
    ) {
        this.api = new ObservableStorageBucketsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param bucketCreateRequest
     */
    public createBucketWithHttpInfo(bucketCreateRequest: BucketCreateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createBucketWithHttpInfo(bucketCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param bucketCreateRequest
     */
    public createBucket(bucketCreateRequest: BucketCreateRequest, _options?: PromiseConfigurationOptions): Promise<BucketCreateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createBucket(bucketCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param bucketName The name of the bucket
     */
    public deleteBucketWithHttpInfo(bucketName: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteBucketWithHttpInfo(bucketName, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param bucketName The name of the bucket
     */
    public deleteBucket(bucketName: string, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteBucket(bucketName, observableOptions);
        return result.toPromise();
    }

    /**
     * List all buckets.
     * List buckets
     * @param [bucket] Filter by bucket (exact match).
     * @param [created] Filter by creation date (exact match).
     * @param [createdGte] Filter by creation date (greater than or equal).
     * @param [createdLte] Filter by creation date (less than or equal).
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModified] Filter by last modified date (exact match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [status] Filter by status (accepts comma-separated values).
     * @param [workloadsAccess] Filter by workloads access (accepts comma-separated values).
     */
    public listBucketsWithHttpInfo(bucket?: string, created?: Date, createdGte?: Date, createdLte?: Date, description?: string, fields?: string, lastEditor?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, workloadsAccess?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedBucketList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listBucketsWithHttpInfo(bucket, created, createdGte, createdLte, description, fields, lastEditor, lastModified, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, status, workloadsAccess, observableOptions);
        return result.toPromise();
    }

    /**
     * List all buckets.
     * List buckets
     * @param [bucket] Filter by bucket (exact match).
     * @param [created] Filter by creation date (exact match).
     * @param [createdGte] Filter by creation date (greater than or equal).
     * @param [createdLte] Filter by creation date (less than or equal).
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModified] Filter by last modified date (exact match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     * @param [status] Filter by status (accepts comma-separated values).
     * @param [workloadsAccess] Filter by workloads access (accepts comma-separated values).
     */
    public listBuckets(bucket?: string, created?: Date, createdGte?: Date, createdLte?: Date, description?: string, fields?: string, lastEditor?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, workloadsAccess?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedBucketList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listBuckets(bucket, created, createdGte, createdLte, description, fields, lastEditor, lastModified, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, status, workloadsAccess, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param bucketName The name of the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveBucketWithHttpInfo(bucketName: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveBucketWithHttpInfo(bucketName, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param bucketName The name of the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveBucket(bucketName: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<BucketCreateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveBucket(bucketName, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param bucketName The name of the bucket
     * @param [patchedBucketRequest]
     */
    public updateBucketWithHttpInfo(bucketName: string, patchedBucketRequest?: PatchedBucketRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateBucketWithHttpInfo(bucketName, patchedBucketRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param bucketName The name of the bucket
     * @param [patchedBucketRequest]
     */
    public updateBucket(bucketName: string, patchedBucketRequest?: PatchedBucketRequest, _options?: PromiseConfigurationOptions): Promise<BucketCreateResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateBucket(bucketName, patchedBucketRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableStorageObjectsApi } from './ObservableAPI';

import { StorageObjectsApiRequestFactory, StorageObjectsApiResponseProcessor} from "../apis/StorageObjectsApi";
export class PromiseStorageObjectsApi {
    private api: ObservableStorageObjectsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: StorageObjectsApiRequestFactory,
        responseProcessor?: StorageObjectsApiResponseProcessor
    ) {
        this.api = new ObservableStorageObjectsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param bucketName The name of the bucket
     * @param newObjectKey The key/path of the destination object within the bucket
     * @param objectKey The key/path of the source object within the bucket
     * @param [body]
     */
    public copyObjectKeyWithHttpInfo(bucketName: string, newObjectKey: string, objectKey: string, body?: any, _options?: PromiseConfigurationOptions): Promise<HttpInfo<any>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.copyObjectKeyWithHttpInfo(bucketName, newObjectKey, objectKey, body, observableOptions);
        return result.toPromise();
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param bucketName The name of the bucket
     * @param newObjectKey The key/path of the destination object within the bucket
     * @param objectKey The key/path of the source object within the bucket
     * @param [body]
     */
    public copyObjectKey(bucketName: string, newObjectKey: string, objectKey: string, body?: any, _options?: PromiseConfigurationOptions): Promise<any> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.copyObjectKey(bucketName, newObjectKey, objectKey, body, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public createObjectKeyWithHttpInfo(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: PromiseConfigurationOptions): Promise<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createObjectKeyWithHttpInfo(bucketName, objectKey, storageContentType, body, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public createObjectKey(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: PromiseConfigurationOptions): Promise<SuccessObjectOperationAsync | SuccessObjectOperation> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createObjectKey(bucketName, objectKey, storageContentType, body, observableOptions);
        return result.toPromise();
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     */
    public deleteObjectKeyWithHttpInfo(bucketName: string, objectKey: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteObjectKeyWithHttpInfo(bucketName, objectKey, observableOptions);
        return result.toPromise();
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     */
    public deleteObjectKey(bucketName: string, objectKey: string, _options?: PromiseConfigurationOptions): Promise<DeleteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteObjectKey(bucketName, objectKey, observableOptions);
        return result.toPromise();
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public downloadObjectWithHttpInfo(bucketName: string, objectKey: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<HttpFile>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.downloadObjectWithHttpInfo(bucketName, objectKey, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public downloadObject(bucketName: string, objectKey: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpFile> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.downloadObject(bucketName, objectKey, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * List objects from bucket
     * List objects from bucket
     * @param bucketName The name of the bucket
     * @param [allLevels] If true, lists objects recursively. If false, lists only the first level using Delimiter&#x3D;\&#39;/\&#39; (default: true).
     * @param [continuationToken] A continuation token for the next page of records.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [maxObjectCount] Number of results to be returned on the page. Limited to 1000 objects.
     * @param [prefix] Filter objects by key prefix. If empty, lists from the bucket root (default: empty).
     */
    public listObjectsWithHttpInfo(bucketName: string, allLevels?: boolean, continuationToken?: string, fields?: string, maxObjectCount?: number, prefix?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ResponseBucketObject>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listObjectsWithHttpInfo(bucketName, allLevels, continuationToken, fields, maxObjectCount, prefix, observableOptions);
        return result.toPromise();
    }

    /**
     * List objects from bucket
     * List objects from bucket
     * @param bucketName The name of the bucket
     * @param [allLevels] If true, lists objects recursively. If false, lists only the first level using Delimiter&#x3D;\&#39;/\&#39; (default: true).
     * @param [continuationToken] A continuation token for the next page of records.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [maxObjectCount] Number of results to be returned on the page. Limited to 1000 objects.
     * @param [prefix] Filter objects by key prefix. If empty, lists from the bucket root (default: empty).
     */
    public listObjects(bucketName: string, allLevels?: boolean, continuationToken?: string, fields?: string, maxObjectCount?: number, prefix?: string, _options?: PromiseConfigurationOptions): Promise<ResponseBucketObject> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listObjects(bucketName, allLevels, continuationToken, fields, maxObjectCount, prefix, observableOptions);
        return result.toPromise();
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public updateObjectKeyWithHttpInfo(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: PromiseConfigurationOptions): Promise<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateObjectKeyWithHttpInfo(bucketName, objectKey, storageContentType, body, observableOptions);
        return result.toPromise();
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public updateObjectKey(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: PromiseConfigurationOptions): Promise<SuccessObjectOperationAsync | SuccessObjectOperation> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateObjectKey(bucketName, objectKey, storageContentType, body, observableOptions);
        return result.toPromise();
    }


}



import { ObservableWAFsApi } from './ObservableAPI';

import { WAFsApiRequestFactory, WAFsApiResponseProcessor} from "../apis/WAFsApi";
export class PromiseWAFsApi {
    private api: ObservableWAFsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: WAFsApiRequestFactory,
        responseProcessor?: WAFsApiResponseProcessor
    ) {
        this.api = new ObservableWAFsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param cloneWAFRequest
     */
    public cloneWafWithHttpInfo(wafId: number, cloneWAFRequest: CloneWAFRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneWafWithHttpInfo(wafId, cloneWAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param cloneWAFRequest
     */
    public cloneWaf(wafId: number, cloneWAFRequest: CloneWAFRequest, _options?: PromiseConfigurationOptions): Promise<WAFResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.cloneWaf(wafId, cloneWAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param wAFRequest
     */
    public createWafWithHttpInfo(wAFRequest: WAFRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWafWithHttpInfo(wAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param wAFRequest
     */
    public createWaf(wAFRequest: WAFRequest, _options?: PromiseConfigurationOptions): Promise<WAFResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWaf(wAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafWithHttpInfo(wafId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWafWithHttpInfo(wafId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWaf(wafId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWaf(wafId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all WAFs owned by your account.
     * List Web Application Firewalls (WAFs)
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listWafsWithHttpInfo(fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedWAFList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWafsWithHttpInfo(fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all WAFs owned by your account.
     * List Web Application Firewalls (WAFs)
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listWafs(fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedWAFList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWafs(fields, id, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRequest]
     */
    public partialUpdateWafWithHttpInfo(wafId: number, patchedWAFRequest?: PatchedWAFRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWafWithHttpInfo(wafId, patchedWAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRequest]
     */
    public partialUpdateWaf(wafId: number, patchedWAFRequest?: PatchedWAFRequest, _options?: PromiseConfigurationOptions): Promise<WAFResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWaf(wafId, patchedWAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafWithHttpInfo(wafId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWafWithHttpInfo(wafId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWaf(wafId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<WAFResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWaf(wafId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRequest
     */
    public updateWafWithHttpInfo(wafId: number, wAFRequest: WAFRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWafWithHttpInfo(wafId, wAFRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRequest
     */
    public updateWaf(wafId: number, wAFRequest: WAFRequest, _options?: PromiseConfigurationOptions): Promise<WAFResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWaf(wafId, wAFRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableWAFsExceptionsApi } from './ObservableAPI';

import { WAFsExceptionsApiRequestFactory, WAFsExceptionsApiResponseProcessor} from "../apis/WAFsExceptionsApi";
export class PromiseWAFsExceptionsApi {
    private api: ObservableWAFsExceptionsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: WAFsExceptionsApiRequestFactory,
        responseProcessor?: WAFsExceptionsApiResponseProcessor
    ) {
        this.api = new ObservableWAFsExceptionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public createWafExceptionWithHttpInfo(wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWafExceptionWithHttpInfo(wafId, wAFRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public createWafException(wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<WAFRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWafException(wafId, wAFRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafExceptionWithHttpInfo(exceptionId: number, wafId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWafExceptionWithHttpInfo(exceptionId, wafId, observableOptions);
        return result.toPromise();
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafException(exceptionId: number, wafId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWafException(exceptionId, wafId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Exceptions associated with a specific WAF owned by your account.
     * List Exceptions for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [createdAtGte] Filter by creation date (greater than or equal).
     * @param [createdAtLte] Filter by creation date (less than or equal).
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [path] Filter by path (case-insensitive, partial match).
     * @param [search] A search term.
     */
    public listWafExceptionsWithHttpInfo(wafId: number, createdAtGte?: Date, createdAtLte?: Date, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, ordering?: string, page?: number, pageSize?: number, path?: string, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedWAFRuleList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWafExceptionsWithHttpInfo(wafId, createdAtGte, createdAtLte, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, ordering, page, pageSize, path, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Exceptions associated with a specific WAF owned by your account.
     * List Exceptions for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [createdAtGte] Filter by creation date (greater than or equal).
     * @param [createdAtLte] Filter by creation date (less than or equal).
     * @param [description] Filter by description (case-insensitive, partial match).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [path] Filter by path (case-insensitive, partial match).
     * @param [search] A search term.
     */
    public listWafExceptions(wafId: number, createdAtGte?: Date, createdAtLte?: Date, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, ordering?: string, page?: number, pageSize?: number, path?: string, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedWAFRuleList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWafExceptions(wafId, createdAtGte, createdAtLte, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, ordering, page, pageSize, path, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRuleRequest]
     */
    public partialUpdateWafExceptionWithHttpInfo(exceptionId: number, wafId: number, patchedWAFRuleRequest?: PatchedWAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWafExceptionWithHttpInfo(exceptionId, wafId, patchedWAFRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRuleRequest]
     */
    public partialUpdateWafException(exceptionId: number, wafId: number, patchedWAFRuleRequest?: PatchedWAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<WAFRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWafException(exceptionId, wafId, patchedWAFRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafExceptionWithHttpInfo(exceptionId: number, wafId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWafExceptionWithHttpInfo(exceptionId, wafId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafException(exceptionId: number, wafId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<WAFRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWafException(exceptionId, wafId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public updateWafExceptionWithHttpInfo(exceptionId: number, wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWafExceptionWithHttpInfo(exceptionId, wafId, wAFRuleRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public updateWafException(exceptionId: number, wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: PromiseConfigurationOptions): Promise<WAFRuleResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWafException(exceptionId, wafId, wAFRuleRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableWorkloadsApi } from './ObservableAPI';

import { WorkloadsApiRequestFactory, WorkloadsApiResponseProcessor} from "../apis/WorkloadsApi";
export class PromiseWorkloadsApi {
    private api: ObservableWorkloadsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: WorkloadsApiRequestFactory,
        responseProcessor?: WorkloadsApiResponseProcessor
    ) {
        this.api = new ObservableWorkloadsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param domain The domain to check, under the Azion workload suffix.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public checkWorkloadDomainAvailabilityWithHttpInfo(domain: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WorkloadDomainAvailabilityResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.checkWorkloadDomainAvailabilityWithHttpInfo(domain, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param domain The domain to check, under the Azion workload suffix.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public checkWorkloadDomainAvailability(domain: string, fields?: string, _options?: PromiseConfigurationOptions): Promise<WorkloadDomainAvailabilityResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.checkWorkloadDomainAvailability(domain, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param workloadRequest
     */
    public createWorkloadWithHttpInfo(workloadRequest: WorkloadRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWorkloadWithHttpInfo(workloadRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param workloadRequest
     */
    public createWorkload(workloadRequest: WorkloadRequest, _options?: PromiseConfigurationOptions): Promise<WorkloadResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.createWorkload(workloadRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param workloadId A unique integer value identifying the workload.
     */
    public deleteWorkloadWithHttpInfo(workloadId: number, _options?: PromiseConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWorkloadWithHttpInfo(workloadId, observableOptions);
        return result.toPromise();
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param workloadId A unique integer value identifying the workload.
     */
    public deleteWorkload(workloadId: number, _options?: PromiseConfigurationOptions): Promise<DeleteAsyncResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.deleteWorkload(workloadId, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Workloads owned by your account.
     * List Workloads
     * @param [active] Filter by active status.
     * @param [digitalCertificateId] Filter by digital certificate id (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [infrastructure] Filter by infrastructure (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [mapName] Filter by map name (case-insensitive, partial match).
     * @param [mtlsTrustedCaCertificateId] Filter by mTLS trusted CA certificate id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listWorkloadsWithHttpInfo(active?: boolean, digitalCertificateId?: number, fields?: string, id?: number, infrastructure?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, mapName?: string, mtlsTrustedCaCertificateId?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<PaginatedWorkloadList>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWorkloadsWithHttpInfo(active, digitalCertificateId, fields, id, infrastructure, lastEditor, lastModifiedGte, lastModifiedLte, mapName, mtlsTrustedCaCertificateId, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * List all Workloads owned by your account.
     * List Workloads
     * @param [active] Filter by active status.
     * @param [digitalCertificateId] Filter by digital certificate id (accepts comma-separated values).
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [id] Filter by id (accepts comma-separated values).
     * @param [infrastructure] Filter by infrastructure (accepts comma-separated values).
     * @param [lastEditor] Filter by last editor (case-insensitive, partial match).
     * @param [lastModifiedGte] Filter by last modified date (greater than or equal).
     * @param [lastModifiedLte] Filter by last modified date (less than or equal).
     * @param [mapName] Filter by map name (case-insensitive, partial match).
     * @param [mtlsTrustedCaCertificateId] Filter by mTLS trusted CA certificate id (accepts comma-separated values).
     * @param [name] Filter by name (case-insensitive, partial match).
     * @param [ordering] Which field to use when ordering the results.
     * @param [page] A page number within the paginated result set.
     * @param [pageSize] A numeric value that indicates the number of items per page.
     * @param [search] A search term.
     */
    public listWorkloads(active?: boolean, digitalCertificateId?: number, fields?: string, id?: number, infrastructure?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, mapName?: string, mtlsTrustedCaCertificateId?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: PromiseConfigurationOptions): Promise<PaginatedWorkloadList> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.listWorkloads(active, digitalCertificateId, fields, id, infrastructure, lastEditor, lastModifiedGte, lastModifiedLte, mapName, mtlsTrustedCaCertificateId, name, ordering, page, pageSize, search, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [patchedWorkloadRequest]
     */
    public partialUpdateWorkloadWithHttpInfo(workloadId: number, patchedWorkloadRequest?: PatchedWorkloadRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWorkloadWithHttpInfo(workloadId, patchedWorkloadRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [patchedWorkloadRequest]
     */
    public partialUpdateWorkload(workloadId: number, patchedWorkloadRequest?: PatchedWorkloadRequest, _options?: PromiseConfigurationOptions): Promise<WorkloadResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.partialUpdateWorkload(workloadId, patchedWorkloadRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWorkloadWithHttpInfo(workloadId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWorkloadWithHttpInfo(workloadId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWorkload(workloadId: number, fields?: string, _options?: PromiseConfigurationOptions): Promise<WorkloadResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.retrieveWorkload(workloadId, fields, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param workloadRequest
     */
    public updateWorkloadWithHttpInfo(workloadId: number, workloadRequest: WorkloadRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWorkloadWithHttpInfo(workloadId, workloadRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param workloadRequest
     */
    public updateWorkload(workloadId: number, workloadRequest: WorkloadRequest, _options?: PromiseConfigurationOptions): Promise<WorkloadResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.updateWorkload(workloadId, workloadRequest, observableOptions);
        return result.toPromise();
    }


}



