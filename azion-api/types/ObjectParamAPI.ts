import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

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

import { ObservableApplicationsApi } from "./ObservableAPI";
import { ApplicationsApiRequestFactory, ApplicationsApiResponseProcessor} from "../apis/ApplicationsApi";

export interface ApplicationsApiCloneApplicationRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApicloneApplication
     */
    applicationId: number
    /**
     * 
     * @type CloneApplicationRequest
     * @memberof ApplicationsApicloneApplication
     */
    cloneApplicationRequest: CloneApplicationRequest
}

export interface ApplicationsApiCreateApplicationRequest {
    /**
     * 
     * @type ApplicationRequest
     * @memberof ApplicationsApicreateApplication
     */
    applicationRequest: ApplicationRequest
}

export interface ApplicationsApiDeleteApplicationRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApideleteApplication
     */
    applicationId: number
}

export interface ApplicationsApiListApplicationsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof ApplicationsApilistApplications
     */
    active?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApilistApplications
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApilistApplications
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApilistApplications
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsApilistApplications
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsApilistApplications
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApilistApplications
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApilistApplications
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApilistApplications
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApilistApplications
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApilistApplications
     */
    search?: string
}

export interface ApplicationsApiPartialUpdateApplicationRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApipartialUpdateApplication
     */
    applicationId: number
    /**
     * 
     * @type PatchedApplicationRequest
     * @memberof ApplicationsApipartialUpdateApplication
     */
    patchedApplicationRequest?: PatchedApplicationRequest
}

export interface ApplicationsApiRetrieveApplicationRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApiretrieveApplication
     */
    applicationId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsApiretrieveApplication
     */
    fields?: string
}

export interface ApplicationsApiUpdateApplicationRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsApiupdateApplication
     */
    applicationId: number
    /**
     * 
     * @type ApplicationRequest
     * @memberof ApplicationsApiupdateApplication
     */
    applicationRequest: ApplicationRequest
}

export class ObjectApplicationsApi {
    private api: ObservableApplicationsApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsApiRequestFactory, responseProcessor?: ApplicationsApiResponseProcessor) {
        this.api = new ObservableApplicationsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param param the request object
     */
    public cloneApplicationWithHttpInfo(param: ApplicationsApiCloneApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        return this.api.cloneApplicationWithHttpInfo(param.applicationId, param.cloneApplicationRequest,  options).toPromise();
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param param the request object
     */
    public cloneApplication(param: ApplicationsApiCloneApplicationRequest, options?: ConfigurationOptions): Promise<ApplicationResponse> {
        return this.api.cloneApplication(param.applicationId, param.cloneApplicationRequest,  options).toPromise();
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param param the request object
     */
    public createApplicationWithHttpInfo(param: ApplicationsApiCreateApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        return this.api.createApplicationWithHttpInfo(param.applicationRequest,  options).toPromise();
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param param the request object
     */
    public createApplication(param: ApplicationsApiCreateApplicationRequest, options?: ConfigurationOptions): Promise<ApplicationResponse> {
        return this.api.createApplication(param.applicationRequest,  options).toPromise();
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param param the request object
     */
    public deleteApplicationWithHttpInfo(param: ApplicationsApiDeleteApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteApplicationWithHttpInfo(param.applicationId,  options).toPromise();
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param param the request object
     */
    public deleteApplication(param: ApplicationsApiDeleteApplicationRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteApplication(param.applicationId,  options).toPromise();
    }

    /**
     * List all Applications owned by your account.
     * List Applications
     * @param param the request object
     */
    public listApplicationsWithHttpInfo(param: ApplicationsApiListApplicationsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedApplicationList>> {
        return this.api.listApplicationsWithHttpInfo(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Applications owned by your account.
     * List Applications
     * @param param the request object
     */
    public listApplications(param: ApplicationsApiListApplicationsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedApplicationList> {
        return this.api.listApplications(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param param the request object
     */
    public partialUpdateApplicationWithHttpInfo(param: ApplicationsApiPartialUpdateApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        return this.api.partialUpdateApplicationWithHttpInfo(param.applicationId, param.patchedApplicationRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param param the request object
     */
    public partialUpdateApplication(param: ApplicationsApiPartialUpdateApplicationRequest, options?: ConfigurationOptions): Promise<ApplicationResponse> {
        return this.api.partialUpdateApplication(param.applicationId, param.patchedApplicationRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param param the request object
     */
    public retrieveApplicationWithHttpInfo(param: ApplicationsApiRetrieveApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        return this.api.retrieveApplicationWithHttpInfo(param.applicationId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param param the request object
     */
    public retrieveApplication(param: ApplicationsApiRetrieveApplicationRequest, options?: ConfigurationOptions): Promise<ApplicationResponse> {
        return this.api.retrieveApplication(param.applicationId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param param the request object
     */
    public updateApplicationWithHttpInfo(param: ApplicationsApiUpdateApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApplicationResponse>> {
        return this.api.updateApplicationWithHttpInfo(param.applicationId, param.applicationRequest,  options).toPromise();
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param param the request object
     */
    public updateApplication(param: ApplicationsApiUpdateApplicationRequest, options?: ConfigurationOptions): Promise<ApplicationResponse> {
        return this.api.updateApplication(param.applicationId, param.applicationRequest,  options).toPromise();
    }

}

import { ObservableApplicationsCacheSettingsApi } from "./ObservableAPI";
import { ApplicationsCacheSettingsApiRequestFactory, ApplicationsCacheSettingsApiResponseProcessor} from "../apis/ApplicationsCacheSettingsApi";

export interface ApplicationsCacheSettingsApiCreateCacheSettingRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApicreateCacheSetting
     */
    applicationId: number
    /**
     * 
     * @type CacheSettingRequest
     * @memberof ApplicationsCacheSettingsApicreateCacheSetting
     */
    cacheSettingRequest: CacheSettingRequest
}

export interface ApplicationsCacheSettingsApiDeleteCacheSettingRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApideleteCacheSetting
     */
    applicationId: number
    /**
     * A unique integer value identifying the cache setting.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApideleteCacheSetting
     */
    cacheSettingId: number
}

export interface ApplicationsCacheSettingsApiListCacheSettingsRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    applicationId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    id?: number
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsCacheSettingsApilistCacheSettings
     */
    search?: string
}

export interface ApplicationsCacheSettingsApiPartialUpdateCacheSettingRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApipartialUpdateCacheSetting
     */
    applicationId: number
    /**
     * A unique integer value identifying the cache setting.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApipartialUpdateCacheSetting
     */
    cacheSettingId: number
    /**
     * 
     * @type PatchedCacheSettingRequest
     * @memberof ApplicationsCacheSettingsApipartialUpdateCacheSetting
     */
    patchedCacheSettingRequest?: PatchedCacheSettingRequest
}

export interface ApplicationsCacheSettingsApiRetrieveCacheSettingRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApiretrieveCacheSetting
     */
    applicationId: number
    /**
     * A unique integer value identifying the cache setting.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApiretrieveCacheSetting
     */
    cacheSettingId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsCacheSettingsApiretrieveCacheSetting
     */
    fields?: string
}

export interface ApplicationsCacheSettingsApiUpdateCacheSettingRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApiupdateCacheSetting
     */
    applicationId: number
    /**
     * A unique integer value identifying the cache setting.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsCacheSettingsApiupdateCacheSetting
     */
    cacheSettingId: number
    /**
     * 
     * @type CacheSettingRequest
     * @memberof ApplicationsCacheSettingsApiupdateCacheSetting
     */
    cacheSettingRequest: CacheSettingRequest
}

export class ObjectApplicationsCacheSettingsApi {
    private api: ObservableApplicationsCacheSettingsApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsCacheSettingsApiRequestFactory, responseProcessor?: ApplicationsCacheSettingsApiResponseProcessor) {
        this.api = new ObservableApplicationsCacheSettingsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param param the request object
     */
    public createCacheSettingWithHttpInfo(param: ApplicationsCacheSettingsApiCreateCacheSettingRequest, options?: ConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        return this.api.createCacheSettingWithHttpInfo(param.applicationId, param.cacheSettingRequest,  options).toPromise();
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param param the request object
     */
    public createCacheSetting(param: ApplicationsCacheSettingsApiCreateCacheSettingRequest, options?: ConfigurationOptions): Promise<CacheSettingResponse> {
        return this.api.createCacheSetting(param.applicationId, param.cacheSettingRequest,  options).toPromise();
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param param the request object
     */
    public deleteCacheSettingWithHttpInfo(param: ApplicationsCacheSettingsApiDeleteCacheSettingRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteCacheSettingWithHttpInfo(param.applicationId, param.cacheSettingId,  options).toPromise();
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param param the request object
     */
    public deleteCacheSetting(param: ApplicationsCacheSettingsApiDeleteCacheSettingRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteCacheSetting(param.applicationId, param.cacheSettingId,  options).toPromise();
    }

    /**
     * List all Cache Settings owned by your account.
     * List all Applications Cache Settings
     * @param param the request object
     */
    public listCacheSettingsWithHttpInfo(param: ApplicationsCacheSettingsApiListCacheSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedCacheSettingList>> {
        return this.api.listCacheSettingsWithHttpInfo(param.applicationId, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Cache Settings owned by your account.
     * List all Applications Cache Settings
     * @param param the request object
     */
    public listCacheSettings(param: ApplicationsCacheSettingsApiListCacheSettingsRequest, options?: ConfigurationOptions): Promise<PaginatedCacheSettingList> {
        return this.api.listCacheSettings(param.applicationId, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param param the request object
     */
    public partialUpdateCacheSettingWithHttpInfo(param: ApplicationsCacheSettingsApiPartialUpdateCacheSettingRequest, options?: ConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        return this.api.partialUpdateCacheSettingWithHttpInfo(param.applicationId, param.cacheSettingId, param.patchedCacheSettingRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param param the request object
     */
    public partialUpdateCacheSetting(param: ApplicationsCacheSettingsApiPartialUpdateCacheSettingRequest, options?: ConfigurationOptions): Promise<CacheSettingResponse> {
        return this.api.partialUpdateCacheSetting(param.applicationId, param.cacheSettingId, param.patchedCacheSettingRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param param the request object
     */
    public retrieveCacheSettingWithHttpInfo(param: ApplicationsCacheSettingsApiRetrieveCacheSettingRequest, options?: ConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        return this.api.retrieveCacheSettingWithHttpInfo(param.applicationId, param.cacheSettingId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param param the request object
     */
    public retrieveCacheSetting(param: ApplicationsCacheSettingsApiRetrieveCacheSettingRequest, options?: ConfigurationOptions): Promise<CacheSettingResponse> {
        return this.api.retrieveCacheSetting(param.applicationId, param.cacheSettingId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param param the request object
     */
    public updateCacheSettingWithHttpInfo(param: ApplicationsCacheSettingsApiUpdateCacheSettingRequest, options?: ConfigurationOptions): Promise<HttpInfo<CacheSettingResponse>> {
        return this.api.updateCacheSettingWithHttpInfo(param.applicationId, param.cacheSettingId, param.cacheSettingRequest,  options).toPromise();
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param param the request object
     */
    public updateCacheSetting(param: ApplicationsCacheSettingsApiUpdateCacheSettingRequest, options?: ConfigurationOptions): Promise<CacheSettingResponse> {
        return this.api.updateCacheSetting(param.applicationId, param.cacheSettingId, param.cacheSettingRequest,  options).toPromise();
    }

}

import { ObservableApplicationsDeviceGroupsApi } from "./ObservableAPI";
import { ApplicationsDeviceGroupsApiRequestFactory, ApplicationsDeviceGroupsApiResponseProcessor} from "../apis/ApplicationsDeviceGroupsApi";

export interface ApplicationsDeviceGroupsApiCreateDeviceGroupRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApicreateDeviceGroup
     */
    applicationId: number
    /**
     * 
     * @type DeviceGroupRequest
     * @memberof ApplicationsDeviceGroupsApicreateDeviceGroup
     */
    deviceGroupRequest: DeviceGroupRequest
}

export interface ApplicationsDeviceGroupsApiDeleteDeviceGroupRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApideleteDeviceGroup
     */
    applicationId: number
    /**
     * A unique integer value identifying the device group.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApideleteDeviceGroup
     */
    deviceGroupId: number
}

export interface ApplicationsDeviceGroupsApiListDeviceGroupsRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    applicationId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    id?: number
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    search?: string
    /**
     * Filter by user agent (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApilistDeviceGroups
     */
    userAgent?: string
}

export interface ApplicationsDeviceGroupsApiPartialUpdateDeviceGroupRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApipartialUpdateDeviceGroup
     */
    applicationId: number
    /**
     * A unique integer value identifying the device group.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApipartialUpdateDeviceGroup
     */
    deviceGroupId: number
    /**
     * 
     * @type PatchedDeviceGroupRequest
     * @memberof ApplicationsDeviceGroupsApipartialUpdateDeviceGroup
     */
    patchedDeviceGroupRequest?: PatchedDeviceGroupRequest
}

export interface ApplicationsDeviceGroupsApiRetrieveDeviceGroupRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApiretrieveDeviceGroup
     */
    applicationId: number
    /**
     * A unique integer value identifying the device group.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApiretrieveDeviceGroup
     */
    deviceGroupId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsDeviceGroupsApiretrieveDeviceGroup
     */
    fields?: string
}

export interface ApplicationsDeviceGroupsApiUpdateDeviceGroupRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApiupdateDeviceGroup
     */
    applicationId: number
    /**
     * A unique integer value identifying the device group.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsDeviceGroupsApiupdateDeviceGroup
     */
    deviceGroupId: number
    /**
     * 
     * @type DeviceGroupRequest
     * @memberof ApplicationsDeviceGroupsApiupdateDeviceGroup
     */
    deviceGroupRequest: DeviceGroupRequest
}

export class ObjectApplicationsDeviceGroupsApi {
    private api: ObservableApplicationsDeviceGroupsApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsDeviceGroupsApiRequestFactory, responseProcessor?: ApplicationsDeviceGroupsApiResponseProcessor) {
        this.api = new ObservableApplicationsDeviceGroupsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param param the request object
     */
    public createDeviceGroupWithHttpInfo(param: ApplicationsDeviceGroupsApiCreateDeviceGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        return this.api.createDeviceGroupWithHttpInfo(param.applicationId, param.deviceGroupRequest,  options).toPromise();
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param param the request object
     */
    public createDeviceGroup(param: ApplicationsDeviceGroupsApiCreateDeviceGroupRequest, options?: ConfigurationOptions): Promise<DeviceGroupResponse> {
        return this.api.createDeviceGroup(param.applicationId, param.deviceGroupRequest,  options).toPromise();
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param param the request object
     */
    public deleteDeviceGroupWithHttpInfo(param: ApplicationsDeviceGroupsApiDeleteDeviceGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteDeviceGroupWithHttpInfo(param.applicationId, param.deviceGroupId,  options).toPromise();
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param param the request object
     */
    public deleteDeviceGroup(param: ApplicationsDeviceGroupsApiDeleteDeviceGroupRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteDeviceGroup(param.applicationId, param.deviceGroupId,  options).toPromise();
    }

    /**
     * List all Device Groups owned by your account.
     * List Applications Device Groups
     * @param param the request object
     */
    public listDeviceGroupsWithHttpInfo(param: ApplicationsDeviceGroupsApiListDeviceGroupsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedDeviceGroupList>> {
        return this.api.listDeviceGroupsWithHttpInfo(param.applicationId, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search, param.userAgent,  options).toPromise();
    }

    /**
     * List all Device Groups owned by your account.
     * List Applications Device Groups
     * @param param the request object
     */
    public listDeviceGroups(param: ApplicationsDeviceGroupsApiListDeviceGroupsRequest, options?: ConfigurationOptions): Promise<PaginatedDeviceGroupList> {
        return this.api.listDeviceGroups(param.applicationId, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search, param.userAgent,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param param the request object
     */
    public partialUpdateDeviceGroupWithHttpInfo(param: ApplicationsDeviceGroupsApiPartialUpdateDeviceGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        return this.api.partialUpdateDeviceGroupWithHttpInfo(param.applicationId, param.deviceGroupId, param.patchedDeviceGroupRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param param the request object
     */
    public partialUpdateDeviceGroup(param: ApplicationsDeviceGroupsApiPartialUpdateDeviceGroupRequest, options?: ConfigurationOptions): Promise<DeviceGroupResponse> {
        return this.api.partialUpdateDeviceGroup(param.applicationId, param.deviceGroupId, param.patchedDeviceGroupRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param param the request object
     */
    public retrieveDeviceGroupWithHttpInfo(param: ApplicationsDeviceGroupsApiRetrieveDeviceGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        return this.api.retrieveDeviceGroupWithHttpInfo(param.applicationId, param.deviceGroupId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param param the request object
     */
    public retrieveDeviceGroup(param: ApplicationsDeviceGroupsApiRetrieveDeviceGroupRequest, options?: ConfigurationOptions): Promise<DeviceGroupResponse> {
        return this.api.retrieveDeviceGroup(param.applicationId, param.deviceGroupId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param param the request object
     */
    public updateDeviceGroupWithHttpInfo(param: ApplicationsDeviceGroupsApiUpdateDeviceGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeviceGroupResponse>> {
        return this.api.updateDeviceGroupWithHttpInfo(param.applicationId, param.deviceGroupId, param.deviceGroupRequest,  options).toPromise();
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param param the request object
     */
    public updateDeviceGroup(param: ApplicationsDeviceGroupsApiUpdateDeviceGroupRequest, options?: ConfigurationOptions): Promise<DeviceGroupResponse> {
        return this.api.updateDeviceGroup(param.applicationId, param.deviceGroupId, param.deviceGroupRequest,  options).toPromise();
    }

}

import { ObservableApplicationsFunctionApi } from "./ObservableAPI";
import { ApplicationsFunctionApiRequestFactory, ApplicationsFunctionApiResponseProcessor} from "../apis/ApplicationsFunctionApi";

export interface ApplicationsFunctionApiCreateApplicationFunctionInstanceRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApicreateApplicationFunctionInstance
     */
    applicationId: number
    /**
     * 
     * @type FunctionInstanceRequest
     * @memberof ApplicationsFunctionApicreateApplicationFunctionInstance
     */
    functionInstanceRequest: FunctionInstanceRequest
}

export interface ApplicationsFunctionApiDeleteApplicationFunctionInstanceRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApideleteApplicationFunctionInstance
     */
    applicationId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApideleteApplicationFunctionInstance
     */
    functionId: number
}

export interface ApplicationsFunctionApiListApplicationFunctionInstancesRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    applicationId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApilistApplicationFunctionInstances
     */
    search?: string
}

export interface ApplicationsFunctionApiPartialUpdateApplicationFunctionInstanceRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApipartialUpdateApplicationFunctionInstance
     */
    applicationId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApipartialUpdateApplicationFunctionInstance
     */
    functionId: number
    /**
     * 
     * @type PatchedFunctionInstanceRequest
     * @memberof ApplicationsFunctionApipartialUpdateApplicationFunctionInstance
     */
    patchedFunctionInstanceRequest?: PatchedFunctionInstanceRequest
}

export interface ApplicationsFunctionApiRetrieveApplicationFunctionInstanceRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApiretrieveApplicationFunctionInstance
     */
    applicationId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApiretrieveApplicationFunctionInstance
     */
    functionId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsFunctionApiretrieveApplicationFunctionInstance
     */
    fields?: string
}

export interface ApplicationsFunctionApiUpdateApplicationFunctionInstanceRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApiupdateApplicationFunctionInstance
     */
    applicationId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsFunctionApiupdateApplicationFunctionInstance
     */
    functionId: number
    /**
     * 
     * @type FunctionInstanceRequest
     * @memberof ApplicationsFunctionApiupdateApplicationFunctionInstance
     */
    functionInstanceRequest: FunctionInstanceRequest
}

export class ObjectApplicationsFunctionApi {
    private api: ObservableApplicationsFunctionApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsFunctionApiRequestFactory, responseProcessor?: ApplicationsFunctionApiResponseProcessor) {
        this.api = new ObservableApplicationsFunctionApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param param the request object
     */
    public createApplicationFunctionInstanceWithHttpInfo(param: ApplicationsFunctionApiCreateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        return this.api.createApplicationFunctionInstanceWithHttpInfo(param.applicationId, param.functionInstanceRequest,  options).toPromise();
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param param the request object
     */
    public createApplicationFunctionInstance(param: ApplicationsFunctionApiCreateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<FunctionInstanceResponse> {
        return this.api.createApplicationFunctionInstance(param.applicationId, param.functionInstanceRequest,  options).toPromise();
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param param the request object
     */
    public deleteApplicationFunctionInstanceWithHttpInfo(param: ApplicationsFunctionApiDeleteApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteApplicationFunctionInstanceWithHttpInfo(param.applicationId, param.functionId,  options).toPromise();
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param param the request object
     */
    public deleteApplicationFunctionInstance(param: ApplicationsFunctionApiDeleteApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteApplicationFunctionInstance(param.applicationId, param.functionId,  options).toPromise();
    }

    /**
     * List all Function Instances for a specific Application owned by your account.
     * List Function Instances
     * @param param the request object
     */
    public listApplicationFunctionInstancesWithHttpInfo(param: ApplicationsFunctionApiListApplicationFunctionInstancesRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedFunctionInstanceList>> {
        return this.api.listApplicationFunctionInstancesWithHttpInfo(param.applicationId, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Function Instances for a specific Application owned by your account.
     * List Function Instances
     * @param param the request object
     */
    public listApplicationFunctionInstances(param: ApplicationsFunctionApiListApplicationFunctionInstancesRequest, options?: ConfigurationOptions): Promise<PaginatedFunctionInstanceList> {
        return this.api.listApplicationFunctionInstances(param.applicationId, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param param the request object
     */
    public partialUpdateApplicationFunctionInstanceWithHttpInfo(param: ApplicationsFunctionApiPartialUpdateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        return this.api.partialUpdateApplicationFunctionInstanceWithHttpInfo(param.applicationId, param.functionId, param.patchedFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param param the request object
     */
    public partialUpdateApplicationFunctionInstance(param: ApplicationsFunctionApiPartialUpdateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<FunctionInstanceResponse> {
        return this.api.partialUpdateApplicationFunctionInstance(param.applicationId, param.functionId, param.patchedFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param param the request object
     */
    public retrieveApplicationFunctionInstanceWithHttpInfo(param: ApplicationsFunctionApiRetrieveApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        return this.api.retrieveApplicationFunctionInstanceWithHttpInfo(param.applicationId, param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param param the request object
     */
    public retrieveApplicationFunctionInstance(param: ApplicationsFunctionApiRetrieveApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<FunctionInstanceResponse> {
        return this.api.retrieveApplicationFunctionInstance(param.applicationId, param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param param the request object
     */
    public updateApplicationFunctionInstanceWithHttpInfo(param: ApplicationsFunctionApiUpdateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionInstanceResponse>> {
        return this.api.updateApplicationFunctionInstanceWithHttpInfo(param.applicationId, param.functionId, param.functionInstanceRequest,  options).toPromise();
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param param the request object
     */
    public updateApplicationFunctionInstance(param: ApplicationsFunctionApiUpdateApplicationFunctionInstanceRequest, options?: ConfigurationOptions): Promise<FunctionInstanceResponse> {
        return this.api.updateApplicationFunctionInstance(param.applicationId, param.functionId, param.functionInstanceRequest,  options).toPromise();
    }

}

import { ObservableApplicationsRequestRulesApi } from "./ObservableAPI";
import { ApplicationsRequestRulesApiRequestFactory, ApplicationsRequestRulesApiResponseProcessor} from "../apis/ApplicationsRequestRulesApi";

export interface ApplicationsRequestRulesApiCreateApplicationRequestRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApicreateApplicationRequestRule
     */
    applicationId: number
    /**
     * 
     * @type RequestPhaseRuleRequest
     * @memberof ApplicationsRequestRulesApicreateApplicationRequestRule
     */
    requestPhaseRuleRequest: RequestPhaseRuleRequest
}

export interface ApplicationsRequestRulesApiDeleteApplicationRequestRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApideleteApplicationRequestRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApideleteApplicationRequestRule
     */
    requestRuleId: number
}

export interface ApplicationsRequestRulesApiListApplicationRequestRulesRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    applicationId: number
    /**
     * Filter by description (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    description?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    name?: string
    /**
     * Filter by order (greater than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    orderGte?: number
    /**
     * Filter by order (less than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    orderLte?: number
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApilistApplicationRequestRules
     */
    search?: string
}

export interface ApplicationsRequestRulesApiPartialUpdateApplicationRequestRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApipartialUpdateApplicationRequestRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApipartialUpdateApplicationRequestRule
     */
    requestRuleId: number
    /**
     * 
     * @type PatchedRequestPhaseRule
     * @memberof ApplicationsRequestRulesApipartialUpdateApplicationRequestRule
     */
    patchedRequestPhaseRule?: PatchedRequestPhaseRule
}

export interface ApplicationsRequestRulesApiRetrieveApplicationRequestRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApiretrieveApplicationRequestRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApiretrieveApplicationRequestRule
     */
    requestRuleId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApiretrieveApplicationRequestRule
     */
    fields?: string
}

export interface ApplicationsRequestRulesApiUpdateApplicationRequestRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRule
     */
    requestRuleId: number
    /**
     * 
     * @type RequestPhaseRuleRequest
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRule
     */
    requestPhaseRuleRequest: RequestPhaseRuleRequest
}

export interface ApplicationsRequestRulesApiUpdateApplicationRequestRulesOrderRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRulesOrder
     */
    applicationId: number
    /**
     * 
     * @type ApplicationRequestPhaseRuleEngineOrder
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRulesOrder
     */
    applicationRequestPhaseRuleEngineOrder: ApplicationRequestPhaseRuleEngineOrder
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsRequestRulesApiupdateApplicationRequestRulesOrder
     */
    search?: string
}

export class ObjectApplicationsRequestRulesApi {
    private api: ObservableApplicationsRequestRulesApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsRequestRulesApiRequestFactory, responseProcessor?: ApplicationsRequestRulesApiResponseProcessor) {
        this.api = new ObservableApplicationsRequestRulesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param param the request object
     */
    public createApplicationRequestRuleWithHttpInfo(param: ApplicationsRequestRulesApiCreateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        return this.api.createApplicationRequestRuleWithHttpInfo(param.applicationId, param.requestPhaseRuleRequest,  options).toPromise();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param param the request object
     */
    public createApplicationRequestRule(param: ApplicationsRequestRulesApiCreateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        return this.api.createApplicationRequestRule(param.applicationId, param.requestPhaseRuleRequest,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param param the request object
     */
    public deleteApplicationRequestRuleWithHttpInfo(param: ApplicationsRequestRulesApiDeleteApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteApplicationRequestRuleWithHttpInfo(param.applicationId, param.requestRuleId,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param param the request object
     */
    public deleteApplicationRequestRule(param: ApplicationsRequestRulesApiDeleteApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteApplicationRequestRule(param.applicationId, param.requestRuleId,  options).toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Request Rules
     * @param param the request object
     */
    public listApplicationRequestRulesWithHttpInfo(param: ApplicationsRequestRulesApiListApplicationRequestRulesRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedRequestPhaseRuleList>> {
        return this.api.listApplicationRequestRulesWithHttpInfo(param.applicationId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Request Rules
     * @param param the request object
     */
    public listApplicationRequestRules(param: ApplicationsRequestRulesApiListApplicationRequestRulesRequest, options?: ConfigurationOptions): Promise<PaginatedRequestPhaseRuleList> {
        return this.api.listApplicationRequestRules(param.applicationId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param param the request object
     */
    public partialUpdateApplicationRequestRuleWithHttpInfo(param: ApplicationsRequestRulesApiPartialUpdateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        return this.api.partialUpdateApplicationRequestRuleWithHttpInfo(param.applicationId, param.requestRuleId, param.patchedRequestPhaseRule,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param param the request object
     */
    public partialUpdateApplicationRequestRule(param: ApplicationsRequestRulesApiPartialUpdateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        return this.api.partialUpdateApplicationRequestRule(param.applicationId, param.requestRuleId, param.patchedRequestPhaseRule,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param param the request object
     */
    public retrieveApplicationRequestRuleWithHttpInfo(param: ApplicationsRequestRulesApiRetrieveApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        return this.api.retrieveApplicationRequestRuleWithHttpInfo(param.applicationId, param.requestRuleId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param param the request object
     */
    public retrieveApplicationRequestRule(param: ApplicationsRequestRulesApiRetrieveApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        return this.api.retrieveApplicationRequestRule(param.applicationId, param.requestRuleId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param param the request object
     */
    public updateApplicationRequestRuleWithHttpInfo(param: ApplicationsRequestRulesApiUpdateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<RequestPhaseRuleResponse>> {
        return this.api.updateApplicationRequestRuleWithHttpInfo(param.applicationId, param.requestRuleId, param.requestPhaseRuleRequest,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param param the request object
     */
    public updateApplicationRequestRule(param: ApplicationsRequestRulesApiUpdateApplicationRequestRuleRequest, options?: ConfigurationOptions): Promise<RequestPhaseRuleResponse> {
        return this.api.updateApplicationRequestRule(param.applicationId, param.requestRuleId, param.requestPhaseRuleRequest,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param param the request object
     */
    public updateApplicationRequestRulesOrderWithHttpInfo(param: ApplicationsRequestRulesApiUpdateApplicationRequestRulesOrderRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedRequestPhaseRuleList>> {
        return this.api.updateApplicationRequestRulesOrderWithHttpInfo(param.applicationId, param.applicationRequestPhaseRuleEngineOrder, param.search,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param param the request object
     */
    public updateApplicationRequestRulesOrder(param: ApplicationsRequestRulesApiUpdateApplicationRequestRulesOrderRequest, options?: ConfigurationOptions): Promise<PaginatedRequestPhaseRuleList> {
        return this.api.updateApplicationRequestRulesOrder(param.applicationId, param.applicationRequestPhaseRuleEngineOrder, param.search,  options).toPromise();
    }

}

import { ObservableApplicationsResponseRulesApi } from "./ObservableAPI";
import { ApplicationsResponseRulesApiRequestFactory, ApplicationsResponseRulesApiResponseProcessor} from "../apis/ApplicationsResponseRulesApi";

export interface ApplicationsResponseRulesApiCreateApplicationResponseRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApicreateApplicationResponseRule
     */
    applicationId: number
    /**
     * 
     * @type ResponsePhaseRuleRequest
     * @memberof ApplicationsResponseRulesApicreateApplicationResponseRule
     */
    responsePhaseRuleRequest: ResponsePhaseRuleRequest
}

export interface ApplicationsResponseRulesApiDeleteApplicationResponseRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApideleteApplicationResponseRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the response rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApideleteApplicationResponseRule
     */
    responseRuleId: number
}

export interface ApplicationsResponseRulesApiListApplicationResponseRulesRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    applicationId: number
    /**
     * Filter by description (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    description?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    name?: string
    /**
     * Filter by order (greater than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    orderGte?: number
    /**
     * Filter by order (less than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    orderLte?: number
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApilistApplicationResponseRules
     */
    search?: string
}

export interface ApplicationsResponseRulesApiPartialUpdateApplicationResponseRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApipartialUpdateApplicationResponseRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the response rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApipartialUpdateApplicationResponseRule
     */
    responseRuleId: number
    /**
     * 
     * @type PatchedResponsePhaseRuleRequest
     * @memberof ApplicationsResponseRulesApipartialUpdateApplicationResponseRule
     */
    patchedResponsePhaseRuleRequest?: PatchedResponsePhaseRuleRequest
}

export interface ApplicationsResponseRulesApiRetrieveApplicationResponseRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApiretrieveApplicationResponseRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the response rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApiretrieveApplicationResponseRule
     */
    responseRuleId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApiretrieveApplicationResponseRule
     */
    fields?: string
}

export interface ApplicationsResponseRulesApiUpdateApplicationResponseRuleRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRule
     */
    applicationId: number
    /**
     * A unique integer value identifying the response rule.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRule
     */
    responseRuleId: number
    /**
     * 
     * @type ResponsePhaseRuleRequest
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRule
     */
    responsePhaseRuleRequest: ResponsePhaseRuleRequest
}

export interface ApplicationsResponseRulesApiUpdateApplicationResponseRulesOrderRequest {
    /**
     * A unique integer value identifying the application.
     * Defaults to: undefined
     * @type number
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRulesOrder
     */
    applicationId: number
    /**
     * 
     * @type ApplicationResponsePhaseRuleEngineOrderRequest
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRulesOrder
     */
    applicationResponsePhaseRuleEngineOrderRequest: ApplicationResponsePhaseRuleEngineOrderRequest
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ApplicationsResponseRulesApiupdateApplicationResponseRulesOrder
     */
    search?: string
}

export class ObjectApplicationsResponseRulesApi {
    private api: ObservableApplicationsResponseRulesApi

    public constructor(configuration: Configuration, requestFactory?: ApplicationsResponseRulesApiRequestFactory, responseProcessor?: ApplicationsResponseRulesApiResponseProcessor) {
        this.api = new ObservableApplicationsResponseRulesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param param the request object
     */
    public createApplicationResponseRuleWithHttpInfo(param: ApplicationsResponseRulesApiCreateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        return this.api.createApplicationResponseRuleWithHttpInfo(param.applicationId, param.responsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param param the request object
     */
    public createApplicationResponseRule(param: ApplicationsResponseRulesApiCreateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        return this.api.createApplicationResponseRule(param.applicationId, param.responsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param param the request object
     */
    public deleteApplicationResponseRuleWithHttpInfo(param: ApplicationsResponseRulesApiDeleteApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteApplicationResponseRuleWithHttpInfo(param.applicationId, param.responseRuleId,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param param the request object
     */
    public deleteApplicationResponseRule(param: ApplicationsResponseRulesApiDeleteApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteApplicationResponseRule(param.applicationId, param.responseRuleId,  options).toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Response Rules
     * @param param the request object
     */
    public listApplicationResponseRulesWithHttpInfo(param: ApplicationsResponseRulesApiListApplicationResponseRulesRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedResponsePhaseRuleList>> {
        return this.api.listApplicationResponseRulesWithHttpInfo(param.applicationId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Rules for a specific Application owned by your account.
     * List Application Response Rules
     * @param param the request object
     */
    public listApplicationResponseRules(param: ApplicationsResponseRulesApiListApplicationResponseRulesRequest, options?: ConfigurationOptions): Promise<PaginatedResponsePhaseRuleList> {
        return this.api.listApplicationResponseRules(param.applicationId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param param the request object
     */
    public partialUpdateApplicationResponseRuleWithHttpInfo(param: ApplicationsResponseRulesApiPartialUpdateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        return this.api.partialUpdateApplicationResponseRuleWithHttpInfo(param.applicationId, param.responseRuleId, param.patchedResponsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param param the request object
     */
    public partialUpdateApplicationResponseRule(param: ApplicationsResponseRulesApiPartialUpdateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        return this.api.partialUpdateApplicationResponseRule(param.applicationId, param.responseRuleId, param.patchedResponsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param param the request object
     */
    public retrieveApplicationResponseRuleWithHttpInfo(param: ApplicationsResponseRulesApiRetrieveApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        return this.api.retrieveApplicationResponseRuleWithHttpInfo(param.applicationId, param.responseRuleId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param param the request object
     */
    public retrieveApplicationResponseRule(param: ApplicationsResponseRulesApiRetrieveApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        return this.api.retrieveApplicationResponseRule(param.applicationId, param.responseRuleId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param param the request object
     */
    public updateApplicationResponseRuleWithHttpInfo(param: ApplicationsResponseRulesApiUpdateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponsePhaseRuleResponse>> {
        return this.api.updateApplicationResponseRuleWithHttpInfo(param.applicationId, param.responseRuleId, param.responsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param param the request object
     */
    public updateApplicationResponseRule(param: ApplicationsResponseRulesApiUpdateApplicationResponseRuleRequest, options?: ConfigurationOptions): Promise<ResponsePhaseRuleResponse> {
        return this.api.updateApplicationResponseRule(param.applicationId, param.responseRuleId, param.responsePhaseRuleRequest,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param param the request object
     */
    public updateApplicationResponseRulesOrderWithHttpInfo(param: ApplicationsResponseRulesApiUpdateApplicationResponseRulesOrderRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedResponsePhaseRuleList>> {
        return this.api.updateApplicationResponseRulesOrderWithHttpInfo(param.applicationId, param.applicationResponsePhaseRuleEngineOrderRequest, param.search,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param param the request object
     */
    public updateApplicationResponseRulesOrder(param: ApplicationsResponseRulesApiUpdateApplicationResponseRulesOrderRequest, options?: ConfigurationOptions): Promise<PaginatedResponsePhaseRuleList> {
        return this.api.updateApplicationResponseRulesOrder(param.applicationId, param.applicationResponsePhaseRuleEngineOrderRequest, param.search,  options).toPromise();
    }

}

import { ObservableAuthLoginApi } from "./ObservableAPI";
import { AuthLoginApiRequestFactory, AuthLoginApiResponseProcessor} from "../apis/AuthLoginApi";

export interface AuthLoginApiAuthUserLoginRequest {
    /**
     * 
     * @type LoginRequest
     * @memberof AuthLoginApiauthUserLogin
     */
    loginRequest: LoginRequest
}

export interface AuthLoginApiAuthUserLoginMethodRequest {
    /**
     * Email address of the user
     * Defaults to: undefined
     * @type string
     * @memberof AuthLoginApiauthUserLoginMethod
     */
    email?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof AuthLoginApiauthUserLoginMethod
     */
    fields?: string
}

export interface AuthLoginApiTotpVerifyRequest {
    /**
     * 
     * @type TOTPVerificationRequest
     * @memberof AuthLoginApitotpVerify
     */
    tOTPVerificationRequest: TOTPVerificationRequest
}

export class ObjectAuthLoginApi {
    private api: ObservableAuthLoginApi

    public constructor(configuration: Configuration, requestFactory?: AuthLoginApiRequestFactory, responseProcessor?: AuthLoginApiResponseProcessor) {
        this.api = new ObservableAuthLoginApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param param the request object
     */
    public authUserLoginWithHttpInfo(param: AuthLoginApiAuthUserLoginRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponseLogin>> {
        return this.api.authUserLoginWithHttpInfo(param.loginRequest,  options).toPromise();
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param param the request object
     */
    public authUserLogin(param: AuthLoginApiAuthUserLoginRequest, options?: ConfigurationOptions): Promise<ResponseLogin> {
        return this.api.authUserLogin(param.loginRequest,  options).toPromise();
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param param the request object
     */
    public authUserLoginMethodWithHttpInfo(param: AuthLoginApiAuthUserLoginMethodRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<UserLoginMethodResponse>> {
        return this.api.authUserLoginMethodWithHttpInfo(param.email, param.fields,  options).toPromise();
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param param the request object
     */
    public authUserLoginMethod(param: AuthLoginApiAuthUserLoginMethodRequest = {}, options?: ConfigurationOptions): Promise<UserLoginMethodResponse> {
        return this.api.authUserLoginMethod(param.email, param.fields,  options).toPromise();
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param param the request object
     */
    public totpVerifyWithHttpInfo(param: AuthLoginApiTotpVerifyRequest, options?: ConfigurationOptions): Promise<HttpInfo<TokenPairResponse>> {
        return this.api.totpVerifyWithHttpInfo(param.tOTPVerificationRequest,  options).toPromise();
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param param the request object
     */
    public totpVerify(param: AuthLoginApiTotpVerifyRequest, options?: ConfigurationOptions): Promise<TokenPairResponse> {
        return this.api.totpVerify(param.tOTPVerificationRequest,  options).toPromise();
    }

}

import { ObservableAuthMFATOTPDeviceApi } from "./ObservableAPI";
import { AuthMFATOTPDeviceApiRequestFactory, AuthMFATOTPDeviceApiResponseProcessor} from "../apis/AuthMFATOTPDeviceApi";

export interface AuthMFATOTPDeviceApiCreateTotpDeviceRequest {
    /**
     * 
     * @type any
     * @memberof AuthMFATOTPDeviceApicreateTotpDevice
     */
    body?: any
}

export interface AuthMFATOTPDeviceApiDeleteTotpDeviceRequest {
    /**
     * A unique integer value identifying the TOTP device.
     * Defaults to: undefined
     * @type number
     * @memberof AuthMFATOTPDeviceApideleteTotpDevice
     */
    deviceId: number
}

export interface AuthMFATOTPDeviceApiListTotpDevicesRequest {
    /**
     * Filter by confirmed status.
     * Defaults to: undefined
     * @type boolean
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    confirmed?: boolean
    /**
     * Filter by user\&#39;s email (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    email?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    id?: string
    /**
     * Filter by user\&#39;s first name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof AuthMFATOTPDeviceApilistTotpDevices
     */
    search?: string
}

export class ObjectAuthMFATOTPDeviceApi {
    private api: ObservableAuthMFATOTPDeviceApi

    public constructor(configuration: Configuration, requestFactory?: AuthMFATOTPDeviceApiRequestFactory, responseProcessor?: AuthMFATOTPDeviceApiResponseProcessor) {
        this.api = new ObservableAuthMFATOTPDeviceApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param param the request object
     */
    public createTotpDeviceWithHttpInfo(param: AuthMFATOTPDeviceApiCreateTotpDeviceRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<TOTPDeviceResponse>> {
        return this.api.createTotpDeviceWithHttpInfo(param.body,  options).toPromise();
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param param the request object
     */
    public createTotpDevice(param: AuthMFATOTPDeviceApiCreateTotpDeviceRequest = {}, options?: ConfigurationOptions): Promise<TOTPDeviceResponse> {
        return this.api.createTotpDevice(param.body,  options).toPromise();
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param param the request object
     */
    public deleteTotpDeviceWithHttpInfo(param: AuthMFATOTPDeviceApiDeleteTotpDeviceRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteTotpDeviceWithHttpInfo(param.deviceId,  options).toPromise();
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param param the request object
     */
    public deleteTotpDevice(param: AuthMFATOTPDeviceApiDeleteTotpDeviceRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteTotpDevice(param.deviceId,  options).toPromise();
    }

    /**
     * List all totp devices for user account and descendant accounts.
     * List of TOTP devices
     * @param param the request object
     */
    public listTotpDevicesWithHttpInfo(param: AuthMFATOTPDeviceApiListTotpDevicesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedTOTPDeviceList>> {
        return this.api.listTotpDevicesWithHttpInfo(param.confirmed, param.email, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all totp devices for user account and descendant accounts.
     * List of TOTP devices
     * @param param the request object
     */
    public listTotpDevices(param: AuthMFATOTPDeviceApiListTotpDevicesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedTOTPDeviceList> {
        return this.api.listTotpDevices(param.confirmed, param.email, param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

}

import { ObservableAuthRefreshAccessTokenApi } from "./ObservableAPI";
import { AuthRefreshAccessTokenApiRequestFactory, AuthRefreshAccessTokenApiResponseProcessor} from "../apis/AuthRefreshAccessTokenApi";

export interface AuthRefreshAccessTokenApiAuthUserRefreshTokenRequest {
    /**
     * 
     * @type TokenRequest
     * @memberof AuthRefreshAccessTokenApiauthUserRefreshToken
     */
    tokenRequest?: TokenRequest
}

export class ObjectAuthRefreshAccessTokenApi {
    private api: ObservableAuthRefreshAccessTokenApi

    public constructor(configuration: Configuration, requestFactory?: AuthRefreshAccessTokenApiRequestFactory, responseProcessor?: AuthRefreshAccessTokenApiResponseProcessor) {
        this.api = new ObservableAuthRefreshAccessTokenApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param param the request object
     */
    public authUserRefreshTokenWithHttpInfo(param: AuthRefreshAccessTokenApiAuthUserRefreshTokenRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<TokenResponse>> {
        return this.api.authUserRefreshTokenWithHttpInfo(param.tokenRequest,  options).toPromise();
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param param the request object
     */
    public authUserRefreshToken(param: AuthRefreshAccessTokenApiAuthUserRefreshTokenRequest = {}, options?: ConfigurationOptions): Promise<TokenResponse> {
        return this.api.authUserRefreshToken(param.tokenRequest,  options).toPromise();
    }

}

import { ObservableAuthRevokeApi } from "./ObservableAPI";
import { AuthRevokeApiRequestFactory, AuthRevokeApiResponseProcessor} from "../apis/AuthRevokeApi";

export interface AuthRevokeApiAuthUserRevokeRequest {
    /**
     * 
     * @type any
     * @memberof AuthRevokeApiauthUserRevoke
     */
    body?: any
}

export class ObjectAuthRevokeApi {
    private api: ObservableAuthRevokeApi

    public constructor(configuration: Configuration, requestFactory?: AuthRevokeApiRequestFactory, responseProcessor?: AuthRevokeApiResponseProcessor) {
        this.api = new ObservableAuthRevokeApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param param the request object
     */
    public authUserRevokeWithHttpInfo(param: AuthRevokeApiAuthUserRevokeRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<StateExecutedResponse>> {
        return this.api.authUserRevokeWithHttpInfo(param.body,  options).toPromise();
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param param the request object
     */
    public authUserRevoke(param: AuthRevokeApiAuthUserRevokeRequest = {}, options?: ConfigurationOptions): Promise<StateExecutedResponse> {
        return this.api.authUserRevoke(param.body,  options).toPromise();
    }

}

import { ObservableConnectorsApi } from "./ObservableAPI";
import { ConnectorsApiRequestFactory, ConnectorsApiResponseProcessor} from "../apis/ConnectorsApi";

export interface ConnectorsApiCreateConnectorRequest {
    /**
     * 
     * @type ConnectorRequest
     * @memberof ConnectorsApicreateConnector
     */
    connectorRequest?: ConnectorRequest
}

export interface ConnectorsApiDeleteConnectorRequest {
    /**
     * A unique integer value identifying the connector.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApideleteConnector
     */
    connectorId: number
}

export interface ConnectorsApiListConnectorsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof ConnectorsApilistConnectors
     */
    active?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApilistConnectors
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ConnectorsApilistConnectors
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof ConnectorsApilistConnectors
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApilistConnectors
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApilistConnectors
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    search?: string
    /**
     * Filter by type (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApilistConnectors
     */
    typeIn?: string
}

export interface ConnectorsApiPartialUpdateConnectorRequest {
    /**
     * A unique integer value identifying the connector.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApipartialUpdateConnector
     */
    connectorId: number
    /**
     * 
     * @type PatchedConnectorRequest
     * @memberof ConnectorsApipartialUpdateConnector
     */
    patchedConnectorRequest?: PatchedConnectorRequest
}

export interface ConnectorsApiRetrieveConnectorRequest {
    /**
     * A unique integer value identifying the connector.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApiretrieveConnector
     */
    connectorId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof ConnectorsApiretrieveConnector
     */
    fields?: string
}

export interface ConnectorsApiUpdateConnectorRequest {
    /**
     * A unique integer value identifying the connector.
     * Defaults to: undefined
     * @type number
     * @memberof ConnectorsApiupdateConnector
     */
    connectorId: number
    /**
     * 
     * @type ConnectorRequest
     * @memberof ConnectorsApiupdateConnector
     */
    connectorRequest?: ConnectorRequest
}

export class ObjectConnectorsApi {
    private api: ObservableConnectorsApi

    public constructor(configuration: Configuration, requestFactory?: ConnectorsApiRequestFactory, responseProcessor?: ConnectorsApiResponseProcessor) {
        this.api = new ObservableConnectorsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param param the request object
     */
    public createConnectorWithHttpInfo(param: ConnectorsApiCreateConnectorRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        return this.api.createConnectorWithHttpInfo(param.connectorRequest,  options).toPromise();
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param param the request object
     */
    public createConnector(param: ConnectorsApiCreateConnectorRequest = {}, options?: ConfigurationOptions): Promise<ConnectorResponse> {
        return this.api.createConnector(param.connectorRequest,  options).toPromise();
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param param the request object
     */
    public deleteConnectorWithHttpInfo(param: ConnectorsApiDeleteConnectorRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteConnectorWithHttpInfo(param.connectorId,  options).toPromise();
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param param the request object
     */
    public deleteConnector(param: ConnectorsApiDeleteConnectorRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteConnector(param.connectorId,  options).toPromise();
    }

    /**
     * List all Connectors owned by your account.
     * List Connectors
     * @param param the request object
     */
    public listConnectorsWithHttpInfo(param: ConnectorsApiListConnectorsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedConnectorList>> {
        return this.api.listConnectorsWithHttpInfo(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search, param.typeIn,  options).toPromise();
    }

    /**
     * List all Connectors owned by your account.
     * List Connectors
     * @param param the request object
     */
    public listConnectors(param: ConnectorsApiListConnectorsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedConnectorList> {
        return this.api.listConnectors(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search, param.typeIn,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param param the request object
     */
    public partialUpdateConnectorWithHttpInfo(param: ConnectorsApiPartialUpdateConnectorRequest, options?: ConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        return this.api.partialUpdateConnectorWithHttpInfo(param.connectorId, param.patchedConnectorRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param param the request object
     */
    public partialUpdateConnector(param: ConnectorsApiPartialUpdateConnectorRequest, options?: ConfigurationOptions): Promise<ConnectorResponse> {
        return this.api.partialUpdateConnector(param.connectorId, param.patchedConnectorRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param param the request object
     */
    public retrieveConnectorWithHttpInfo(param: ConnectorsApiRetrieveConnectorRequest, options?: ConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        return this.api.retrieveConnectorWithHttpInfo(param.connectorId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param param the request object
     */
    public retrieveConnector(param: ConnectorsApiRetrieveConnectorRequest, options?: ConfigurationOptions): Promise<ConnectorResponse> {
        return this.api.retrieveConnector(param.connectorId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param param the request object
     */
    public updateConnectorWithHttpInfo(param: ConnectorsApiUpdateConnectorRequest, options?: ConfigurationOptions): Promise<HttpInfo<ConnectorResponse>> {
        return this.api.updateConnectorWithHttpInfo(param.connectorId, param.connectorRequest,  options).toPromise();
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param param the request object
     */
    public updateConnector(param: ConnectorsApiUpdateConnectorRequest, options?: ConfigurationOptions): Promise<ConnectorResponse> {
        return this.api.updateConnector(param.connectorId, param.connectorRequest,  options).toPromise();
    }

}

import { ObservableCustomPagesApi } from "./ObservableAPI";
import { CustomPagesApiRequestFactory, CustomPagesApiResponseProcessor} from "../apis/CustomPagesApi";

export interface CustomPagesApiCreateCustomPageRequest {
    /**
     * 
     * @type CustomPageRequest
     * @memberof CustomPagesApicreateCustomPage
     */
    customPageRequest: CustomPageRequest
}

export interface CustomPagesApiDeleteCustomPageRequest {
    /**
     * A unique integer value identifying the custom page.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApideleteCustomPage
     */
    customPageId: number
}

export interface CustomPagesApiListCustomPagesRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof CustomPagesApilistCustomPages
     */
    active?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApilistCustomPages
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApilistCustomPages
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApilistCustomPages
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof CustomPagesApilistCustomPages
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof CustomPagesApilistCustomPages
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApilistCustomPages
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApilistCustomPages
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApilistCustomPages
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApilistCustomPages
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApilistCustomPages
     */
    search?: string
}

export interface CustomPagesApiPartialUpdateCustomPageRequest {
    /**
     * A unique integer value identifying the custom page.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApipartialUpdateCustomPage
     */
    customPageId: number
    /**
     * 
     * @type PatchedCustomPageRequest
     * @memberof CustomPagesApipartialUpdateCustomPage
     */
    patchedCustomPageRequest?: PatchedCustomPageRequest
}

export interface CustomPagesApiRetrieveCustomPageRequest {
    /**
     * A unique integer value identifying the custom page.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApiretrieveCustomPage
     */
    customPageId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof CustomPagesApiretrieveCustomPage
     */
    fields?: string
}

export interface CustomPagesApiUpdateCustomPageRequest {
    /**
     * A unique integer value identifying the custom page.
     * Defaults to: undefined
     * @type number
     * @memberof CustomPagesApiupdateCustomPage
     */
    customPageId: number
    /**
     * 
     * @type CustomPageRequest
     * @memberof CustomPagesApiupdateCustomPage
     */
    customPageRequest: CustomPageRequest
}

export class ObjectCustomPagesApi {
    private api: ObservableCustomPagesApi

    public constructor(configuration: Configuration, requestFactory?: CustomPagesApiRequestFactory, responseProcessor?: CustomPagesApiResponseProcessor) {
        this.api = new ObservableCustomPagesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param param the request object
     */
    public createCustomPageWithHttpInfo(param: CustomPagesApiCreateCustomPageRequest, options?: ConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        return this.api.createCustomPageWithHttpInfo(param.customPageRequest,  options).toPromise();
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param param the request object
     */
    public createCustomPage(param: CustomPagesApiCreateCustomPageRequest, options?: ConfigurationOptions): Promise<CustomPageResponse> {
        return this.api.createCustomPage(param.customPageRequest,  options).toPromise();
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param param the request object
     */
    public deleteCustomPageWithHttpInfo(param: CustomPagesApiDeleteCustomPageRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteCustomPageWithHttpInfo(param.customPageId,  options).toPromise();
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param param the request object
     */
    public deleteCustomPage(param: CustomPagesApiDeleteCustomPageRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteCustomPage(param.customPageId,  options).toPromise();
    }

    /**
     * List all Custom Pages owned by your account.
     * List Custom Pages
     * @param param the request object
     */
    public listCustomPagesWithHttpInfo(param: CustomPagesApiListCustomPagesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedCustomPageList>> {
        return this.api.listCustomPagesWithHttpInfo(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Custom Pages owned by your account.
     * List Custom Pages
     * @param param the request object
     */
    public listCustomPages(param: CustomPagesApiListCustomPagesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedCustomPageList> {
        return this.api.listCustomPages(param.active, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param param the request object
     */
    public partialUpdateCustomPageWithHttpInfo(param: CustomPagesApiPartialUpdateCustomPageRequest, options?: ConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        return this.api.partialUpdateCustomPageWithHttpInfo(param.customPageId, param.patchedCustomPageRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param param the request object
     */
    public partialUpdateCustomPage(param: CustomPagesApiPartialUpdateCustomPageRequest, options?: ConfigurationOptions): Promise<CustomPageResponse> {
        return this.api.partialUpdateCustomPage(param.customPageId, param.patchedCustomPageRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param param the request object
     */
    public retrieveCustomPageWithHttpInfo(param: CustomPagesApiRetrieveCustomPageRequest, options?: ConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        return this.api.retrieveCustomPageWithHttpInfo(param.customPageId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param param the request object
     */
    public retrieveCustomPage(param: CustomPagesApiRetrieveCustomPageRequest, options?: ConfigurationOptions): Promise<CustomPageResponse> {
        return this.api.retrieveCustomPage(param.customPageId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param param the request object
     */
    public updateCustomPageWithHttpInfo(param: CustomPagesApiUpdateCustomPageRequest, options?: ConfigurationOptions): Promise<HttpInfo<CustomPageResponse>> {
        return this.api.updateCustomPageWithHttpInfo(param.customPageId, param.customPageRequest,  options).toPromise();
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param param the request object
     */
    public updateCustomPage(param: CustomPagesApiUpdateCustomPageRequest, options?: ConfigurationOptions): Promise<CustomPageResponse> {
        return this.api.updateCustomPage(param.customPageId, param.customPageRequest,  options).toPromise();
    }

}

import { ObservableDataStreamDataSourcesApi } from "./ObservableAPI";
import { DataStreamDataSourcesApiRequestFactory, DataStreamDataSourcesApiResponseProcessor} from "../apis/DataStreamDataSourcesApi";

export interface DataStreamDataSourcesApiListDataSourcesRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    active?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    fields?: string
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    search?: string
    /**
     * Filter by slug (case-insensitive, exact match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamDataSourcesApilistDataSources
     */
    slug?: string
}

export class ObjectDataStreamDataSourcesApi {
    private api: ObservableDataStreamDataSourcesApi

    public constructor(configuration: Configuration, requestFactory?: DataStreamDataSourcesApiRequestFactory, responseProcessor?: DataStreamDataSourcesApiResponseProcessor) {
        this.api = new ObservableDataStreamDataSourcesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * List all Data Sources.
     * List of Data Sources
     * @param param the request object
     */
    public listDataSourcesWithHttpInfo(param: DataStreamDataSourcesApiListDataSourcesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedDataSourceList>> {
        return this.api.listDataSourcesWithHttpInfo(param.active, param.fields, param.name, param.ordering, param.page, param.pageSize, param.search, param.slug,  options).toPromise();
    }

    /**
     * List all Data Sources.
     * List of Data Sources
     * @param param the request object
     */
    public listDataSources(param: DataStreamDataSourcesApiListDataSourcesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedDataSourceList> {
        return this.api.listDataSources(param.active, param.fields, param.name, param.ordering, param.page, param.pageSize, param.search, param.slug,  options).toPromise();
    }

}

import { ObservableDataStreamStreamsApi } from "./ObservableAPI";
import { DataStreamStreamsApiRequestFactory, DataStreamStreamsApiResponseProcessor} from "../apis/DataStreamStreamsApi";

export interface DataStreamStreamsApiCreateDataStreamRequest {
    /**
     * 
     * @type DataStreamRequest
     * @memberof DataStreamStreamsApicreateDataStream
     */
    dataStreamRequest: DataStreamRequest
}

export interface DataStreamStreamsApiDeleteDataStreamRequest {
    /**
     * A unique integer value identifying the data stream.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApideleteDataStream
     */
    streamId: number
}

export interface DataStreamStreamsApiListDataStreamsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof DataStreamStreamsApilistDataStreams
     */
    active?: boolean
    /**
     * Filter by created date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamStreamsApilistDataStreams
     */
    createdGte?: Date
    /**
     * Filter by created date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamStreamsApilistDataStreams
     */
    createdLte?: Date
    /**
     * Filter by data set id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApilistDataStreams
     */
    dataSetId?: number
    /**
     * Filter by data source (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    dataSource?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApilistDataStreams
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamStreamsApilistDataStreams
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamStreamsApilistDataStreams
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApilistDataStreams
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApilistDataStreams
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApilistDataStreams
     */
    search?: string
}

export interface DataStreamStreamsApiPartialUpdateDataStreamRequest {
    /**
     * A unique integer value identifying the data stream.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApipartialUpdateDataStream
     */
    streamId: number
    /**
     * 
     * @type PatchedDataStreamRequest
     * @memberof DataStreamStreamsApipartialUpdateDataStream
     */
    patchedDataStreamRequest?: PatchedDataStreamRequest
}

export interface DataStreamStreamsApiRetrieveDataStreamRequest {
    /**
     * A unique integer value identifying the data stream.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApiretrieveDataStream
     */
    streamId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamStreamsApiretrieveDataStream
     */
    fields?: string
}

export interface DataStreamStreamsApiUpdateDataStreamRequest {
    /**
     * A unique integer value identifying the data stream.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamStreamsApiupdateDataStream
     */
    streamId: number
    /**
     * 
     * @type DataStreamRequest
     * @memberof DataStreamStreamsApiupdateDataStream
     */
    dataStreamRequest: DataStreamRequest
}

export class ObjectDataStreamStreamsApi {
    private api: ObservableDataStreamStreamsApi

    public constructor(configuration: Configuration, requestFactory?: DataStreamStreamsApiRequestFactory, responseProcessor?: DataStreamStreamsApiResponseProcessor) {
        this.api = new ObservableDataStreamStreamsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param param the request object
     */
    public createDataStreamWithHttpInfo(param: DataStreamStreamsApiCreateDataStreamRequest, options?: ConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        return this.api.createDataStreamWithHttpInfo(param.dataStreamRequest,  options).toPromise();
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param param the request object
     */
    public createDataStream(param: DataStreamStreamsApiCreateDataStreamRequest, options?: ConfigurationOptions): Promise<DataStreamResponse> {
        return this.api.createDataStream(param.dataStreamRequest,  options).toPromise();
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param param the request object
     */
    public deleteDataStreamWithHttpInfo(param: DataStreamStreamsApiDeleteDataStreamRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteDataStreamWithHttpInfo(param.streamId,  options).toPromise();
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param param the request object
     */
    public deleteDataStream(param: DataStreamStreamsApiDeleteDataStreamRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteDataStream(param.streamId,  options).toPromise();
    }

    /**
     * List all Data Streams owned by your account.
     * List Data Streams
     * @param param the request object
     */
    public listDataStreamsWithHttpInfo(param: DataStreamStreamsApiListDataStreamsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedDataStreamList>> {
        return this.api.listDataStreamsWithHttpInfo(param.active, param.createdGte, param.createdLte, param.dataSetId, param.dataSource, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Data Streams owned by your account.
     * List Data Streams
     * @param param the request object
     */
    public listDataStreams(param: DataStreamStreamsApiListDataStreamsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedDataStreamList> {
        return this.api.listDataStreams(param.active, param.createdGte, param.createdLte, param.dataSetId, param.dataSource, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param param the request object
     */
    public partialUpdateDataStreamWithHttpInfo(param: DataStreamStreamsApiPartialUpdateDataStreamRequest, options?: ConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        return this.api.partialUpdateDataStreamWithHttpInfo(param.streamId, param.patchedDataStreamRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param param the request object
     */
    public partialUpdateDataStream(param: DataStreamStreamsApiPartialUpdateDataStreamRequest, options?: ConfigurationOptions): Promise<DataStreamResponse> {
        return this.api.partialUpdateDataStream(param.streamId, param.patchedDataStreamRequest,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param param the request object
     */
    public retrieveDataStreamWithHttpInfo(param: DataStreamStreamsApiRetrieveDataStreamRequest, options?: ConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        return this.api.retrieveDataStreamWithHttpInfo(param.streamId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param param the request object
     */
    public retrieveDataStream(param: DataStreamStreamsApiRetrieveDataStreamRequest, options?: ConfigurationOptions): Promise<DataStreamResponse> {
        return this.api.retrieveDataStream(param.streamId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param param the request object
     */
    public updateDataStreamWithHttpInfo(param: DataStreamStreamsApiUpdateDataStreamRequest, options?: ConfigurationOptions): Promise<HttpInfo<DataStreamResponse>> {
        return this.api.updateDataStreamWithHttpInfo(param.streamId, param.dataStreamRequest,  options).toPromise();
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param param the request object
     */
    public updateDataStream(param: DataStreamStreamsApiUpdateDataStreamRequest, options?: ConfigurationOptions): Promise<DataStreamResponse> {
        return this.api.updateDataStream(param.streamId, param.dataStreamRequest,  options).toPromise();
    }

}

import { ObservableDataStreamTemplatesApi } from "./ObservableAPI";
import { DataStreamTemplatesApiRequestFactory, DataStreamTemplatesApiResponseProcessor} from "../apis/DataStreamTemplatesApi";

export interface DataStreamTemplatesApiCreateTemplateRequest {
    /**
     * 
     * @type TemplateRequest
     * @memberof DataStreamTemplatesApicreateTemplate
     */
    templateRequest: TemplateRequest
}

export interface DataStreamTemplatesApiDeleteTemplateRequest {
    /**
     * A unique integer value identifying the template.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApideleteTemplate
     */
    templateId: number
}

export interface DataStreamTemplatesApiListTemplatesRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof DataStreamTemplatesApilistTemplates
     */
    active?: boolean
    /**
     * Filter by created date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamTemplatesApilistTemplates
     */
    createdAtGte?: Date
    /**
     * Filter by created date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamTemplatesApilistTemplates
     */
    createdAtLte?: Date
    /**
     * Filter by custom status (true for custom templates, false for default templates).
     * Defaults to: undefined
     * @type boolean
     * @memberof DataStreamTemplatesApilistTemplates
     */
    custom?: boolean
    /**
     * Filter by data set (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    dataSet?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApilistTemplates
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamTemplatesApilistTemplates
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DataStreamTemplatesApilistTemplates
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApilistTemplates
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApilistTemplates
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApilistTemplates
     */
    search?: string
}

export interface DataStreamTemplatesApiPartialUpdateTemplateRequest {
    /**
     * A unique integer value identifying the template.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApipartialUpdateTemplate
     */
    templateId: number
    /**
     * 
     * @type PatchedTemplateRequest
     * @memberof DataStreamTemplatesApipartialUpdateTemplate
     */
    patchedTemplateRequest?: PatchedTemplateRequest
}

export interface DataStreamTemplatesApiRetrieveTemplateRequest {
    /**
     * A unique integer value identifying the template.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApiretrieveTemplate
     */
    templateId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DataStreamTemplatesApiretrieveTemplate
     */
    fields?: string
}

export interface DataStreamTemplatesApiUpdateTemplateRequest {
    /**
     * A unique integer value identifying the template.
     * Defaults to: undefined
     * @type number
     * @memberof DataStreamTemplatesApiupdateTemplate
     */
    templateId: number
    /**
     * 
     * @type TemplateRequest
     * @memberof DataStreamTemplatesApiupdateTemplate
     */
    templateRequest: TemplateRequest
}

export class ObjectDataStreamTemplatesApi {
    private api: ObservableDataStreamTemplatesApi

    public constructor(configuration: Configuration, requestFactory?: DataStreamTemplatesApiRequestFactory, responseProcessor?: DataStreamTemplatesApiResponseProcessor) {
        this.api = new ObservableDataStreamTemplatesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param param the request object
     */
    public createTemplateWithHttpInfo(param: DataStreamTemplatesApiCreateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        return this.api.createTemplateWithHttpInfo(param.templateRequest,  options).toPromise();
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param param the request object
     */
    public createTemplate(param: DataStreamTemplatesApiCreateTemplateRequest, options?: ConfigurationOptions): Promise<TemplateResponse> {
        return this.api.createTemplate(param.templateRequest,  options).toPromise();
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param param the request object
     */
    public deleteTemplateWithHttpInfo(param: DataStreamTemplatesApiDeleteTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteTemplateWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param param the request object
     */
    public deleteTemplate(param: DataStreamTemplatesApiDeleteTemplateRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteTemplate(param.templateId,  options).toPromise();
    }

    /**
     * List all Templates owned by your account.
     * List Templates
     * @param param the request object
     */
    public listTemplatesWithHttpInfo(param: DataStreamTemplatesApiListTemplatesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedTemplateList>> {
        return this.api.listTemplatesWithHttpInfo(param.active, param.createdAtGte, param.createdAtLte, param.custom, param.dataSet, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Templates owned by your account.
     * List Templates
     * @param param the request object
     */
    public listTemplates(param: DataStreamTemplatesApiListTemplatesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedTemplateList> {
        return this.api.listTemplates(param.active, param.createdAtGte, param.createdAtLte, param.custom, param.dataSet, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param param the request object
     */
    public partialUpdateTemplateWithHttpInfo(param: DataStreamTemplatesApiPartialUpdateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        return this.api.partialUpdateTemplateWithHttpInfo(param.templateId, param.patchedTemplateRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param param the request object
     */
    public partialUpdateTemplate(param: DataStreamTemplatesApiPartialUpdateTemplateRequest, options?: ConfigurationOptions): Promise<TemplateResponse> {
        return this.api.partialUpdateTemplate(param.templateId, param.patchedTemplateRequest,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param param the request object
     */
    public retrieveTemplateWithHttpInfo(param: DataStreamTemplatesApiRetrieveTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        return this.api.retrieveTemplateWithHttpInfo(param.templateId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param param the request object
     */
    public retrieveTemplate(param: DataStreamTemplatesApiRetrieveTemplateRequest, options?: ConfigurationOptions): Promise<TemplateResponse> {
        return this.api.retrieveTemplate(param.templateId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param param the request object
     */
    public updateTemplateWithHttpInfo(param: DataStreamTemplatesApiUpdateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateResponse>> {
        return this.api.updateTemplateWithHttpInfo(param.templateId, param.templateRequest,  options).toPromise();
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param param the request object
     */
    public updateTemplate(param: DataStreamTemplatesApiUpdateTemplateRequest, options?: ConfigurationOptions): Promise<TemplateResponse> {
        return this.api.updateTemplate(param.templateId, param.templateRequest,  options).toPromise();
    }

}

import { ObservableDigitalCertificatesCertificateRevocationListsApi } from "./ObservableAPI";
import { DigitalCertificatesCertificateRevocationListsApiRequestFactory, DigitalCertificatesCertificateRevocationListsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateRevocationListsApi";

export interface DigitalCertificatesCertificateRevocationListsApiCreateCertificateRevocationListRequest {
    /**
     * 
     * @type CertificateRevocationList
     * @memberof DigitalCertificatesCertificateRevocationListsApicreateCertificateRevocationList
     */
    certificateRevocationList: CertificateRevocationList
}

export interface DigitalCertificatesCertificateRevocationListsApiDeleteCertificateRevocationListRequest {
    /**
     * The unique identifier of the certificate revocation list
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApideleteCertificateRevocationList
     */
    crlId: number
}

export interface DigitalCertificatesCertificateRevocationListsApiListCertificateRevocationListsRequest {
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    fields?: string
    /**
     * Filter by CRL ID (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    id?: number
    /**
     * Filter by issuer (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    issuer?: string
    /**
     * Filter by exact last modified date and time.
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastModified?: Date
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastModifiedLte?: Date
    /**
     * Filter by exact last update date and time.
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastUpdate?: Date
    /**
     * Filter by last update date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastUpdateGte?: Date
    /**
     * Filter by last update date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    lastUpdateLte?: Date
    /**
     * Filter by CRL name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    name?: string
    /**
     * Filter by exact next update date and time.
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    nextUpdate?: Date
    /**
     * Filter by next update date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    nextUpdateGte?: Date
    /**
     * Filter by next update date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    nextUpdateLte?: Date
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApilistCertificateRevocationLists
     */
    search?: string
}

export interface DigitalCertificatesCertificateRevocationListsApiPartialUpdateCertificateRevocationListRequest {
    /**
     * The unique identifier of the certificate revocation list
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApipartialUpdateCertificateRevocationList
     */
    crlId: number
    /**
     * 
     * @type PatchedCertificateRevocationList
     * @memberof DigitalCertificatesCertificateRevocationListsApipartialUpdateCertificateRevocationList
     */
    patchedCertificateRevocationList?: PatchedCertificateRevocationList
}

export interface DigitalCertificatesCertificateRevocationListsApiRetrieveCertificateRevocationListRequest {
    /**
     * The unique identifier of the certificate revocation list
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApiretrieveCertificateRevocationList
     */
    crlId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificateRevocationListsApiretrieveCertificateRevocationList
     */
    fields?: string
}

export interface DigitalCertificatesCertificateRevocationListsApiUpdateCertificateRevocationListRequest {
    /**
     * The unique identifier of the certificate revocation list
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificateRevocationListsApiupdateCertificateRevocationList
     */
    crlId: number
    /**
     * 
     * @type CertificateRevocationList
     * @memberof DigitalCertificatesCertificateRevocationListsApiupdateCertificateRevocationList
     */
    certificateRevocationList: CertificateRevocationList
}

export class ObjectDigitalCertificatesCertificateRevocationListsApi {
    private api: ObservableDigitalCertificatesCertificateRevocationListsApi

    public constructor(configuration: Configuration, requestFactory?: DigitalCertificatesCertificateRevocationListsApiRequestFactory, responseProcessor?: DigitalCertificatesCertificateRevocationListsApiResponseProcessor) {
        this.api = new ObservableDigitalCertificatesCertificateRevocationListsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param param the request object
     */
    public createCertificateRevocationListWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiCreateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        return this.api.createCertificateRevocationListWithHttpInfo(param.certificateRevocationList,  options).toPromise();
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param param the request object
     */
    public createCertificateRevocationList(param: DigitalCertificatesCertificateRevocationListsApiCreateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<CertificateRevocationListResponse> {
        return this.api.createCertificateRevocationList(param.certificateRevocationList,  options).toPromise();
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param param the request object
     */
    public deleteCertificateRevocationListWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiDeleteCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteCertificateRevocationListWithHttpInfo(param.crlId,  options).toPromise();
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param param the request object
     */
    public deleteCertificateRevocationList(param: DigitalCertificatesCertificateRevocationListsApiDeleteCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteCertificateRevocationList(param.crlId,  options).toPromise();
    }

    /**
     * List all certificate revocation lists (CRL) owned by your account.
     * List certificate revocation lists (CRL)
     * @param param the request object
     */
    public listCertificateRevocationListsWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiListCertificateRevocationListsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedCertificateRevocationList>> {
        return this.api.listCertificateRevocationListsWithHttpInfo(param.fields, param.id, param.issuer, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.lastUpdate, param.lastUpdateGte, param.lastUpdateLte, param.name, param.nextUpdate, param.nextUpdateGte, param.nextUpdateLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all certificate revocation lists (CRL) owned by your account.
     * List certificate revocation lists (CRL)
     * @param param the request object
     */
    public listCertificateRevocationLists(param: DigitalCertificatesCertificateRevocationListsApiListCertificateRevocationListsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedCertificateRevocationList> {
        return this.api.listCertificateRevocationLists(param.fields, param.id, param.issuer, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.lastUpdate, param.lastUpdateGte, param.lastUpdateLte, param.name, param.nextUpdate, param.nextUpdateGte, param.nextUpdateLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param param the request object
     */
    public partialUpdateCertificateRevocationListWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiPartialUpdateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        return this.api.partialUpdateCertificateRevocationListWithHttpInfo(param.crlId, param.patchedCertificateRevocationList,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param param the request object
     */
    public partialUpdateCertificateRevocationList(param: DigitalCertificatesCertificateRevocationListsApiPartialUpdateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<CertificateRevocationListResponse> {
        return this.api.partialUpdateCertificateRevocationList(param.crlId, param.patchedCertificateRevocationList,  options).toPromise();
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param param the request object
     */
    public retrieveCertificateRevocationListWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiRetrieveCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        return this.api.retrieveCertificateRevocationListWithHttpInfo(param.crlId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param param the request object
     */
    public retrieveCertificateRevocationList(param: DigitalCertificatesCertificateRevocationListsApiRetrieveCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<CertificateRevocationListResponse> {
        return this.api.retrieveCertificateRevocationList(param.crlId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param param the request object
     */
    public updateCertificateRevocationListWithHttpInfo(param: DigitalCertificatesCertificateRevocationListsApiUpdateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateRevocationListResponse>> {
        return this.api.updateCertificateRevocationListWithHttpInfo(param.crlId, param.certificateRevocationList,  options).toPromise();
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param param the request object
     */
    public updateCertificateRevocationList(param: DigitalCertificatesCertificateRevocationListsApiUpdateCertificateRevocationListRequest, options?: ConfigurationOptions): Promise<CertificateRevocationListResponse> {
        return this.api.updateCertificateRevocationList(param.crlId, param.certificateRevocationList,  options).toPromise();
    }

}

import { ObservableDigitalCertificatesCertificateSigningRequestsApi } from "./ObservableAPI";
import { DigitalCertificatesCertificateSigningRequestsApiRequestFactory, DigitalCertificatesCertificateSigningRequestsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateSigningRequestsApi";

export interface DigitalCertificatesCertificateSigningRequestsApiCreateCertificateSigningRequestRequest {
    /**
     * 
     * @type CertificateSigningRequest
     * @memberof DigitalCertificatesCertificateSigningRequestsApicreateCertificateSigningRequest
     */
    certificateSigningRequest: CertificateSigningRequest
}

export class ObjectDigitalCertificatesCertificateSigningRequestsApi {
    private api: ObservableDigitalCertificatesCertificateSigningRequestsApi

    public constructor(configuration: Configuration, requestFactory?: DigitalCertificatesCertificateSigningRequestsApiRequestFactory, responseProcessor?: DigitalCertificatesCertificateSigningRequestsApiResponseProcessor) {
        this.api = new ObservableDigitalCertificatesCertificateSigningRequestsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param param the request object
     */
    public createCertificateSigningRequestWithHttpInfo(param: DigitalCertificatesCertificateSigningRequestsApiCreateCertificateSigningRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.createCertificateSigningRequestWithHttpInfo(param.certificateSigningRequest,  options).toPromise();
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param param the request object
     */
    public createCertificateSigningRequest(param: DigitalCertificatesCertificateSigningRequestsApiCreateCertificateSigningRequestRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.createCertificateSigningRequest(param.certificateSigningRequest,  options).toPromise();
    }

}

import { ObservableDigitalCertificatesCertificatesApi } from "./ObservableAPI";
import { DigitalCertificatesCertificatesApiRequestFactory, DigitalCertificatesCertificatesApiResponseProcessor} from "../apis/DigitalCertificatesCertificatesApi";

export interface DigitalCertificatesCertificatesApiCreateCertificateRequest {
    /**
     * 
     * @type Certificate
     * @memberof DigitalCertificatesCertificatesApicreateCertificate
     */
    certificate: Certificate
}

export interface DigitalCertificatesCertificatesApiDeleteCertificateRequest {
    /**
     * The unique identifier of the certificate
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApideleteCertificate
     */
    certificateId: number
}

export interface DigitalCertificatesCertificatesApiListCertificatesRequest {
    /**
     * Filter by certificate type (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    certificateType?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    fields?: string
    /**
     * Filter by certificate ID (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    id?: number
    /**
     * Filter by issuer (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    issuer?: string
    /**
     * Filter by exact last modified date and time.
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    lastModified?: Date
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    lastModifiedLte?: Date
    /**
     * Filter by managed status.
     * Defaults to: undefined
     * @type boolean
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    managed?: boolean
    /**
     * Filter by certificate name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    pageSize?: number
    /**
     * Filter by exact renewed date and time.
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    renewedAt?: Date
    /**
     * Filter by renewed date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    renewedAtGte?: Date
    /**
     * Filter by renewed date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    renewedAtLte?: Date
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApilistCertificates
     */
    search?: string
}

export interface DigitalCertificatesCertificatesApiPartialUpdateCertificateRequest {
    /**
     * The unique identifier of the certificate
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApipartialUpdateCertificate
     */
    certificateId: number
    /**
     * 
     * @type PatchedCertificate
     * @memberof DigitalCertificatesCertificatesApipartialUpdateCertificate
     */
    patchedCertificate?: PatchedCertificate
}

export interface DigitalCertificatesCertificatesApiRetrieveCertificateRequest {
    /**
     * The unique identifier of the certificate
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApiretrieveCertificate
     */
    certificateId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof DigitalCertificatesCertificatesApiretrieveCertificate
     */
    fields?: string
}

export interface DigitalCertificatesCertificatesApiUpdateCertificateRequest {
    /**
     * The unique identifier of the certificate
     * Defaults to: undefined
     * @type number
     * @memberof DigitalCertificatesCertificatesApiupdateCertificate
     */
    certificateId: number
    /**
     * 
     * @type Certificate
     * @memberof DigitalCertificatesCertificatesApiupdateCertificate
     */
    certificate: Certificate
}

export class ObjectDigitalCertificatesCertificatesApi {
    private api: ObservableDigitalCertificatesCertificatesApi

    public constructor(configuration: Configuration, requestFactory?: DigitalCertificatesCertificatesApiRequestFactory, responseProcessor?: DigitalCertificatesCertificatesApiResponseProcessor) {
        this.api = new ObservableDigitalCertificatesCertificatesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param param the request object
     */
    public createCertificateWithHttpInfo(param: DigitalCertificatesCertificatesApiCreateCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.createCertificateWithHttpInfo(param.certificate,  options).toPromise();
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param param the request object
     */
    public createCertificate(param: DigitalCertificatesCertificatesApiCreateCertificateRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.createCertificate(param.certificate,  options).toPromise();
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param param the request object
     */
    public deleteCertificateWithHttpInfo(param: DigitalCertificatesCertificatesApiDeleteCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteCertificateWithHttpInfo(param.certificateId,  options).toPromise();
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param param the request object
     */
    public deleteCertificate(param: DigitalCertificatesCertificatesApiDeleteCertificateRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteCertificate(param.certificateId,  options).toPromise();
    }

    /**
     * List all certificates owned by your account.
     * List certificates
     * @param param the request object
     */
    public listCertificatesWithHttpInfo(param: DigitalCertificatesCertificatesApiListCertificatesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedCertificateList>> {
        return this.api.listCertificatesWithHttpInfo(param.certificateType, param.fields, param.id, param.issuer, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.managed, param.name, param.ordering, param.page, param.pageSize, param.renewedAt, param.renewedAtGte, param.renewedAtLte, param.search,  options).toPromise();
    }

    /**
     * List all certificates owned by your account.
     * List certificates
     * @param param the request object
     */
    public listCertificates(param: DigitalCertificatesCertificatesApiListCertificatesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedCertificateList> {
        return this.api.listCertificates(param.certificateType, param.fields, param.id, param.issuer, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.managed, param.name, param.ordering, param.page, param.pageSize, param.renewedAt, param.renewedAtGte, param.renewedAtLte, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param param the request object
     */
    public partialUpdateCertificateWithHttpInfo(param: DigitalCertificatesCertificatesApiPartialUpdateCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.partialUpdateCertificateWithHttpInfo(param.certificateId, param.patchedCertificate,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param param the request object
     */
    public partialUpdateCertificate(param: DigitalCertificatesCertificatesApiPartialUpdateCertificateRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.partialUpdateCertificate(param.certificateId, param.patchedCertificate,  options).toPromise();
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param param the request object
     */
    public retrieveCertificateWithHttpInfo(param: DigitalCertificatesCertificatesApiRetrieveCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.retrieveCertificateWithHttpInfo(param.certificateId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param param the request object
     */
    public retrieveCertificate(param: DigitalCertificatesCertificatesApiRetrieveCertificateRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.retrieveCertificate(param.certificateId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param param the request object
     */
    public updateCertificateWithHttpInfo(param: DigitalCertificatesCertificatesApiUpdateCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.updateCertificateWithHttpInfo(param.certificateId, param.certificate,  options).toPromise();
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param param the request object
     */
    public updateCertificate(param: DigitalCertificatesCertificatesApiUpdateCertificateRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.updateCertificate(param.certificateId, param.certificate,  options).toPromise();
    }

}

import { ObservableDigitalCertificatesRequestACertificateApi } from "./ObservableAPI";
import { DigitalCertificatesRequestACertificateApiRequestFactory, DigitalCertificatesRequestACertificateApiResponseProcessor} from "../apis/DigitalCertificatesRequestACertificateApi";

export interface DigitalCertificatesRequestACertificateApiRequestCertificateRequest {
    /**
     * 
     * @type CertificateRequest
     * @memberof DigitalCertificatesRequestACertificateApirequestCertificate
     */
    certificateRequest: CertificateRequest
}

export class ObjectDigitalCertificatesRequestACertificateApi {
    private api: ObservableDigitalCertificatesRequestACertificateApi

    public constructor(configuration: Configuration, requestFactory?: DigitalCertificatesRequestACertificateApiRequestFactory, responseProcessor?: DigitalCertificatesRequestACertificateApiResponseProcessor) {
        this.api = new ObservableDigitalCertificatesRequestACertificateApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param param the request object
     */
    public requestCertificateWithHttpInfo(param: DigitalCertificatesRequestACertificateApiRequestCertificateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CertificateResponse>> {
        return this.api.requestCertificateWithHttpInfo(param.certificateRequest,  options).toPromise();
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param param the request object
     */
    public requestCertificate(param: DigitalCertificatesRequestACertificateApiRequestCertificateRequest, options?: ConfigurationOptions): Promise<CertificateResponse> {
        return this.api.requestCertificate(param.certificateRequest,  options).toPromise();
    }

}

import { ObservableEdgeDNSDNSSECApi } from "./ObservableAPI";
import { EdgeDNSDNSSECApiRequestFactory, EdgeDNSDNSSECApiResponseProcessor} from "../apis/EdgeDNSDNSSECApi";

export interface EdgeDNSDNSSECApiPartialUpdateDnssecRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSDNSSECApipartialUpdateDnssec
     */
    zoneId: number
    /**
     * 
     * @type PatchedDNSSECRequest
     * @memberof EdgeDNSDNSSECApipartialUpdateDnssec
     */
    patchedDNSSECRequest?: PatchedDNSSECRequest
}

export interface EdgeDNSDNSSECApiRetrieveDnssecRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSDNSSECApiretrieveDnssec
     */
    zoneId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSDNSSECApiretrieveDnssec
     */
    fields?: string
}

export interface EdgeDNSDNSSECApiUpdateDnssecRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSDNSSECApiupdateDnssec
     */
    zoneId: number
    /**
     * 
     * @type DNSSECRequest
     * @memberof EdgeDNSDNSSECApiupdateDnssec
     */
    dNSSECRequest: DNSSECRequest
}

export class ObjectEdgeDNSDNSSECApi {
    private api: ObservableEdgeDNSDNSSECApi

    public constructor(configuration: Configuration, requestFactory?: EdgeDNSDNSSECApiRequestFactory, responseProcessor?: EdgeDNSDNSSECApiResponseProcessor) {
        this.api = new ObservableEdgeDNSDNSSECApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param param the request object
     */
    public partialUpdateDnssecWithHttpInfo(param: EdgeDNSDNSSECApiPartialUpdateDnssecRequest, options?: ConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        return this.api.partialUpdateDnssecWithHttpInfo(param.zoneId, param.patchedDNSSECRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param param the request object
     */
    public partialUpdateDnssec(param: EdgeDNSDNSSECApiPartialUpdateDnssecRequest, options?: ConfigurationOptions): Promise<DNSSECResponse> {
        return this.api.partialUpdateDnssec(param.zoneId, param.patchedDNSSECRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param param the request object
     */
    public retrieveDnssecWithHttpInfo(param: EdgeDNSDNSSECApiRetrieveDnssecRequest, options?: ConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        return this.api.retrieveDnssecWithHttpInfo(param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param param the request object
     */
    public retrieveDnssec(param: EdgeDNSDNSSECApiRetrieveDnssecRequest, options?: ConfigurationOptions): Promise<DNSSECResponse> {
        return this.api.retrieveDnssec(param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param param the request object
     */
    public updateDnssecWithHttpInfo(param: EdgeDNSDNSSECApiUpdateDnssecRequest, options?: ConfigurationOptions): Promise<HttpInfo<DNSSECResponse>> {
        return this.api.updateDnssecWithHttpInfo(param.zoneId, param.dNSSECRequest,  options).toPromise();
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param param the request object
     */
    public updateDnssec(param: EdgeDNSDNSSECApiUpdateDnssecRequest, options?: ConfigurationOptions): Promise<DNSSECResponse> {
        return this.api.updateDnssec(param.zoneId, param.dNSSECRequest,  options).toPromise();
    }

}

import { ObservableEdgeDNSRecordsApi } from "./ObservableAPI";
import { EdgeDNSRecordsApiRequestFactory, EdgeDNSRecordsApiResponseProcessor} from "../apis/EdgeDNSRecordsApi";

export interface EdgeDNSRecordsApiCreateDnsRecordRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApicreateDnsRecord
     */
    zoneId: number
    /**
     * 
     * @type RecordRequest
     * @memberof EdgeDNSRecordsApicreateDnsRecord
     */
    recordRequest: RecordRequest
}

export interface EdgeDNSRecordsApiDeleteDnsRecordRequest {
    /**
     * A unique integer value identifying the DNS Record.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApideleteDnsRecord
     */
    recordId: number
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApideleteDnsRecord
     */
    zoneId: number
}

export interface EdgeDNSRecordsApiListDnsRecordsRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    zoneId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    fields?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSRecordsApilistDnsRecords
     */
    search?: string
}

export interface EdgeDNSRecordsApiPartialUpdateDnsRecordRequest {
    /**
     * A unique integer value identifying the DNS Record.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApipartialUpdateDnsRecord
     */
    recordId: number
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApipartialUpdateDnsRecord
     */
    zoneId: number
    /**
     * 
     * @type PatchedRecordRequest
     * @memberof EdgeDNSRecordsApipartialUpdateDnsRecord
     */
    patchedRecordRequest?: PatchedRecordRequest
}

export interface EdgeDNSRecordsApiRetrieveDnsRecordRequest {
    /**
     * A unique integer value identifying the DNS Record.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApiretrieveDnsRecord
     */
    recordId: number
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApiretrieveDnsRecord
     */
    zoneId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSRecordsApiretrieveDnsRecord
     */
    fields?: string
}

export interface EdgeDNSRecordsApiUpdateDnsRecordRequest {
    /**
     * A unique integer value identifying the DNS Record.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApiupdateDnsRecord
     */
    recordId: number
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSRecordsApiupdateDnsRecord
     */
    zoneId: number
    /**
     * 
     * @type RecordRequest
     * @memberof EdgeDNSRecordsApiupdateDnsRecord
     */
    recordRequest: RecordRequest
}

export class ObjectEdgeDNSRecordsApi {
    private api: ObservableEdgeDNSRecordsApi

    public constructor(configuration: Configuration, requestFactory?: EdgeDNSRecordsApiRequestFactory, responseProcessor?: EdgeDNSRecordsApiResponseProcessor) {
        this.api = new ObservableEdgeDNSRecordsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param param the request object
     */
    public createDnsRecordWithHttpInfo(param: EdgeDNSRecordsApiCreateDnsRecordRequest, options?: ConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        return this.api.createDnsRecordWithHttpInfo(param.zoneId, param.recordRequest,  options).toPromise();
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param param the request object
     */
    public createDnsRecord(param: EdgeDNSRecordsApiCreateDnsRecordRequest, options?: ConfigurationOptions): Promise<RecordResponse> {
        return this.api.createDnsRecord(param.zoneId, param.recordRequest,  options).toPromise();
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param param the request object
     */
    public deleteDnsRecordWithHttpInfo(param: EdgeDNSRecordsApiDeleteDnsRecordRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteDnsRecordWithHttpInfo(param.recordId, param.zoneId,  options).toPromise();
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param param the request object
     */
    public deleteDnsRecord(param: EdgeDNSRecordsApiDeleteDnsRecordRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteDnsRecord(param.recordId, param.zoneId,  options).toPromise();
    }

    /**
     * List all DNS Records from a DNS Zone owned by your account.
     * List DNS Records
     * @param param the request object
     */
    public listDnsRecordsWithHttpInfo(param: EdgeDNSRecordsApiListDnsRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedRecordList>> {
        return this.api.listDnsRecordsWithHttpInfo(param.zoneId, param.fields, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all DNS Records from a DNS Zone owned by your account.
     * List DNS Records
     * @param param the request object
     */
    public listDnsRecords(param: EdgeDNSRecordsApiListDnsRecordsRequest, options?: ConfigurationOptions): Promise<PaginatedRecordList> {
        return this.api.listDnsRecords(param.zoneId, param.fields, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param param the request object
     */
    public partialUpdateDnsRecordWithHttpInfo(param: EdgeDNSRecordsApiPartialUpdateDnsRecordRequest, options?: ConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        return this.api.partialUpdateDnsRecordWithHttpInfo(param.recordId, param.zoneId, param.patchedRecordRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param param the request object
     */
    public partialUpdateDnsRecord(param: EdgeDNSRecordsApiPartialUpdateDnsRecordRequest, options?: ConfigurationOptions): Promise<RecordResponse> {
        return this.api.partialUpdateDnsRecord(param.recordId, param.zoneId, param.patchedRecordRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param param the request object
     */
    public retrieveDnsRecordWithHttpInfo(param: EdgeDNSRecordsApiRetrieveDnsRecordRequest, options?: ConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        return this.api.retrieveDnsRecordWithHttpInfo(param.recordId, param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param param the request object
     */
    public retrieveDnsRecord(param: EdgeDNSRecordsApiRetrieveDnsRecordRequest, options?: ConfigurationOptions): Promise<RecordResponse> {
        return this.api.retrieveDnsRecord(param.recordId, param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param param the request object
     */
    public updateDnsRecordWithHttpInfo(param: EdgeDNSRecordsApiUpdateDnsRecordRequest, options?: ConfigurationOptions): Promise<HttpInfo<RecordResponse>> {
        return this.api.updateDnsRecordWithHttpInfo(param.recordId, param.zoneId, param.recordRequest,  options).toPromise();
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param param the request object
     */
    public updateDnsRecord(param: EdgeDNSRecordsApiUpdateDnsRecordRequest, options?: ConfigurationOptions): Promise<RecordResponse> {
        return this.api.updateDnsRecord(param.recordId, param.zoneId, param.recordRequest,  options).toPromise();
    }

}

import { ObservableEdgeDNSZonesApi } from "./ObservableAPI";
import { EdgeDNSZonesApiRequestFactory, EdgeDNSZonesApiResponseProcessor} from "../apis/EdgeDNSZonesApi";

export interface EdgeDNSZonesApiCreateDnsZoneRequest {
    /**
     * 
     * @type ZoneRequest
     * @memberof EdgeDNSZonesApicreateDnsZone
     */
    zoneRequest: ZoneRequest
}

export interface EdgeDNSZonesApiDeleteDnsZoneRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApideleteDnsZone
     */
    zoneId: number
}

export interface EdgeDNSZonesApiListDnsZonesRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    active?: boolean
    /**
     * Filter by domain (exact match).
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    domain?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    fields?: string
    /**
     * Filter by name (exact match).
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApilistDnsZones
     */
    search?: string
}

export interface EdgeDNSZonesApiPartialUpdateDnsZoneRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApipartialUpdateDnsZone
     */
    zoneId: number
    /**
     * 
     * @type PatchedUpdateZoneRequest
     * @memberof EdgeDNSZonesApipartialUpdateDnsZone
     */
    patchedUpdateZoneRequest?: PatchedUpdateZoneRequest
}

export interface EdgeDNSZonesApiRetrieveDnsZoneRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApiretrieveDnsZone
     */
    zoneId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof EdgeDNSZonesApiretrieveDnsZone
     */
    fields?: string
}

export interface EdgeDNSZonesApiUpdateDnsZoneRequest {
    /**
     * A unique integer value identifying the DNS Zone.
     * Defaults to: undefined
     * @type number
     * @memberof EdgeDNSZonesApiupdateDnsZone
     */
    zoneId: number
    /**
     * 
     * @type UpdateZoneRequest
     * @memberof EdgeDNSZonesApiupdateDnsZone
     */
    updateZoneRequest: UpdateZoneRequest
}

export class ObjectEdgeDNSZonesApi {
    private api: ObservableEdgeDNSZonesApi

    public constructor(configuration: Configuration, requestFactory?: EdgeDNSZonesApiRequestFactory, responseProcessor?: EdgeDNSZonesApiResponseProcessor) {
        this.api = new ObservableEdgeDNSZonesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param param the request object
     */
    public createDnsZoneWithHttpInfo(param: EdgeDNSZonesApiCreateDnsZoneRequest, options?: ConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        return this.api.createDnsZoneWithHttpInfo(param.zoneRequest,  options).toPromise();
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param param the request object
     */
    public createDnsZone(param: EdgeDNSZonesApiCreateDnsZoneRequest, options?: ConfigurationOptions): Promise<ZoneResponse> {
        return this.api.createDnsZone(param.zoneRequest,  options).toPromise();
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param param the request object
     */
    public deleteDnsZoneWithHttpInfo(param: EdgeDNSZonesApiDeleteDnsZoneRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteDnsZoneWithHttpInfo(param.zoneId,  options).toPromise();
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param param the request object
     */
    public deleteDnsZone(param: EdgeDNSZonesApiDeleteDnsZoneRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteDnsZone(param.zoneId,  options).toPromise();
    }

    /**
     * List all DNS Zones owned by your account.
     * List DNS Zones
     * @param param the request object
     */
    public listDnsZonesWithHttpInfo(param: EdgeDNSZonesApiListDnsZonesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedZoneList>> {
        return this.api.listDnsZonesWithHttpInfo(param.active, param.domain, param.fields, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all DNS Zones owned by your account.
     * List DNS Zones
     * @param param the request object
     */
    public listDnsZones(param: EdgeDNSZonesApiListDnsZonesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedZoneList> {
        return this.api.listDnsZones(param.active, param.domain, param.fields, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param param the request object
     */
    public partialUpdateDnsZoneWithHttpInfo(param: EdgeDNSZonesApiPartialUpdateDnsZoneRequest, options?: ConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        return this.api.partialUpdateDnsZoneWithHttpInfo(param.zoneId, param.patchedUpdateZoneRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param param the request object
     */
    public partialUpdateDnsZone(param: EdgeDNSZonesApiPartialUpdateDnsZoneRequest, options?: ConfigurationOptions): Promise<ZoneResponse> {
        return this.api.partialUpdateDnsZone(param.zoneId, param.patchedUpdateZoneRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param param the request object
     */
    public retrieveDnsZoneWithHttpInfo(param: EdgeDNSZonesApiRetrieveDnsZoneRequest, options?: ConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        return this.api.retrieveDnsZoneWithHttpInfo(param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param param the request object
     */
    public retrieveDnsZone(param: EdgeDNSZonesApiRetrieveDnsZoneRequest, options?: ConfigurationOptions): Promise<ZoneResponse> {
        return this.api.retrieveDnsZone(param.zoneId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param param the request object
     */
    public updateDnsZoneWithHttpInfo(param: EdgeDNSZonesApiUpdateDnsZoneRequest, options?: ConfigurationOptions): Promise<HttpInfo<ZoneResponse>> {
        return this.api.updateDnsZoneWithHttpInfo(param.zoneId, param.updateZoneRequest,  options).toPromise();
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param param the request object
     */
    public updateDnsZone(param: EdgeDNSZonesApiUpdateDnsZoneRequest, options?: ConfigurationOptions): Promise<ZoneResponse> {
        return this.api.updateDnsZone(param.zoneId, param.updateZoneRequest,  options).toPromise();
    }

}

import { ObservableFirewallsApi } from "./ObservableAPI";
import { FirewallsApiRequestFactory, FirewallsApiResponseProcessor} from "../apis/FirewallsApi";

export interface FirewallsApiCloneFirewallRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApicloneFirewall
     */
    firewallId: number
    /**
     * 
     * @type CloneFirewallRequest
     * @memberof FirewallsApicloneFirewall
     */
    cloneFirewallRequest: CloneFirewallRequest
}

export interface FirewallsApiCreateFirewallRequest {
    /**
     * 
     * @type FirewallRequest
     * @memberof FirewallsApicreateFirewall
     */
    firewallRequest: FirewallRequest
}

export interface FirewallsApiDeleteFirewallRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApideleteFirewall
     */
    firewallId: number
}

export interface FirewallsApiListFirewallsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof FirewallsApilistFirewalls
     */
    active?: boolean
    /**
     * Filter by debug rules status.
     * Defaults to: undefined
     * @type boolean
     * @memberof FirewallsApilistFirewalls
     */
    debug?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApilistFirewalls
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApilistFirewalls
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApilistFirewalls
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsApilistFirewalls
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsApilistFirewalls
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApilistFirewalls
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApilistFirewalls
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApilistFirewalls
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApilistFirewalls
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApilistFirewalls
     */
    search?: string
}

export interface FirewallsApiPartialUpdateFirewallRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApipartialUpdateFirewall
     */
    firewallId: number
    /**
     * 
     * @type PatchedFirewallRequest
     * @memberof FirewallsApipartialUpdateFirewall
     */
    patchedFirewallRequest?: PatchedFirewallRequest
}

export interface FirewallsApiRetrieveFirewallRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApiretrieveFirewall
     */
    firewallId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsApiretrieveFirewall
     */
    fields?: string
}

export interface FirewallsApiUpdateFirewallRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsApiupdateFirewall
     */
    firewallId: number
    /**
     * 
     * @type FirewallRequest
     * @memberof FirewallsApiupdateFirewall
     */
    firewallRequest: FirewallRequest
}

export class ObjectFirewallsApi {
    private api: ObservableFirewallsApi

    public constructor(configuration: Configuration, requestFactory?: FirewallsApiRequestFactory, responseProcessor?: FirewallsApiResponseProcessor) {
        this.api = new ObservableFirewallsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param param the request object
     */
    public cloneFirewallWithHttpInfo(param: FirewallsApiCloneFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        return this.api.cloneFirewallWithHttpInfo(param.firewallId, param.cloneFirewallRequest,  options).toPromise();
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param param the request object
     */
    public cloneFirewall(param: FirewallsApiCloneFirewallRequest, options?: ConfigurationOptions): Promise<FirewallResponse> {
        return this.api.cloneFirewall(param.firewallId, param.cloneFirewallRequest,  options).toPromise();
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param param the request object
     */
    public createFirewallWithHttpInfo(param: FirewallsApiCreateFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        return this.api.createFirewallWithHttpInfo(param.firewallRequest,  options).toPromise();
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param param the request object
     */
    public createFirewall(param: FirewallsApiCreateFirewallRequest, options?: ConfigurationOptions): Promise<FirewallResponse> {
        return this.api.createFirewall(param.firewallRequest,  options).toPromise();
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param param the request object
     */
    public deleteFirewallWithHttpInfo(param: FirewallsApiDeleteFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteFirewallWithHttpInfo(param.firewallId,  options).toPromise();
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param param the request object
     */
    public deleteFirewall(param: FirewallsApiDeleteFirewallRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteFirewall(param.firewallId,  options).toPromise();
    }

    /**
     * List all Firewalls owned by your account.
     * List Firewalls
     * @param param the request object
     */
    public listFirewallsWithHttpInfo(param: FirewallsApiListFirewallsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedFirewallList>> {
        return this.api.listFirewallsWithHttpInfo(param.active, param.debug, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Firewalls owned by your account.
     * List Firewalls
     * @param param the request object
     */
    public listFirewalls(param: FirewallsApiListFirewallsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedFirewallList> {
        return this.api.listFirewalls(param.active, param.debug, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param param the request object
     */
    public partialUpdateFirewallWithHttpInfo(param: FirewallsApiPartialUpdateFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        return this.api.partialUpdateFirewallWithHttpInfo(param.firewallId, param.patchedFirewallRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param param the request object
     */
    public partialUpdateFirewall(param: FirewallsApiPartialUpdateFirewallRequest, options?: ConfigurationOptions): Promise<FirewallResponse> {
        return this.api.partialUpdateFirewall(param.firewallId, param.patchedFirewallRequest,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param param the request object
     */
    public retrieveFirewallWithHttpInfo(param: FirewallsApiRetrieveFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        return this.api.retrieveFirewallWithHttpInfo(param.firewallId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param param the request object
     */
    public retrieveFirewall(param: FirewallsApiRetrieveFirewallRequest, options?: ConfigurationOptions): Promise<FirewallResponse> {
        return this.api.retrieveFirewall(param.firewallId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param param the request object
     */
    public updateFirewallWithHttpInfo(param: FirewallsApiUpdateFirewallRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallResponse>> {
        return this.api.updateFirewallWithHttpInfo(param.firewallId, param.firewallRequest,  options).toPromise();
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param param the request object
     */
    public updateFirewall(param: FirewallsApiUpdateFirewallRequest, options?: ConfigurationOptions): Promise<FirewallResponse> {
        return this.api.updateFirewall(param.firewallId, param.firewallRequest,  options).toPromise();
    }

}

import { ObservableFirewallsFunctionApi } from "./ObservableAPI";
import { FirewallsFunctionApiRequestFactory, FirewallsFunctionApiResponseProcessor} from "../apis/FirewallsFunctionApi";

export interface FirewallsFunctionApiCreateFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApicreateFirewallFunction
     */
    firewallId: number
    /**
     * 
     * @type FirewallFunctionInstanceRequest
     * @memberof FirewallsFunctionApicreateFirewallFunction
     */
    firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest
}

export interface FirewallsFunctionApiDeleteFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApideleteFirewallFunction
     */
    firewallId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApideleteFirewallFunction
     */
    functionId: number
}

export interface FirewallsFunctionApiListFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    firewallId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApilistFirewallFunction
     */
    search?: string
}

export interface FirewallsFunctionApiPartialUpdateFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApipartialUpdateFirewallFunction
     */
    firewallId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApipartialUpdateFirewallFunction
     */
    functionId: number
    /**
     * 
     * @type PatchedFirewallFunctionInstanceRequest
     * @memberof FirewallsFunctionApipartialUpdateFirewallFunction
     */
    patchedFirewallFunctionInstanceRequest?: PatchedFirewallFunctionInstanceRequest
}

export interface FirewallsFunctionApiRetrieveFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApiretrieveFirewallFunction
     */
    firewallId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApiretrieveFirewallFunction
     */
    functionId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsFunctionApiretrieveFirewallFunction
     */
    fields?: string
}

export interface FirewallsFunctionApiUpdateFirewallFunctionRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApiupdateFirewallFunction
     */
    firewallId: number
    /**
     * A unique integer value identifying the function instance.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsFunctionApiupdateFirewallFunction
     */
    functionId: number
    /**
     * 
     * @type FirewallFunctionInstanceRequest
     * @memberof FirewallsFunctionApiupdateFirewallFunction
     */
    firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest
}

export class ObjectFirewallsFunctionApi {
    private api: ObservableFirewallsFunctionApi

    public constructor(configuration: Configuration, requestFactory?: FirewallsFunctionApiRequestFactory, responseProcessor?: FirewallsFunctionApiResponseProcessor) {
        this.api = new ObservableFirewallsFunctionApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param param the request object
     */
    public createFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiCreateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        return this.api.createFirewallFunctionWithHttpInfo(param.firewallId, param.firewallFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param param the request object
     */
    public createFirewallFunction(param: FirewallsFunctionApiCreateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        return this.api.createFirewallFunction(param.firewallId, param.firewallFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param param the request object
     */
    public deleteFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiDeleteFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteFirewallFunctionWithHttpInfo(param.firewallId, param.functionId,  options).toPromise();
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param param the request object
     */
    public deleteFirewallFunction(param: FirewallsFunctionApiDeleteFirewallFunctionRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteFirewallFunction(param.firewallId, param.functionId,  options).toPromise();
    }

    /**
     * List all Function Instances for a specific Firewall owned by your account.
     * List Firewall Function
     * @param param the request object
     */
    public listFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiListFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedFirewallFunctionInstanceList>> {
        return this.api.listFirewallFunctionWithHttpInfo(param.firewallId, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Function Instances for a specific Firewall owned by your account.
     * List Firewall Function
     * @param param the request object
     */
    public listFirewallFunction(param: FirewallsFunctionApiListFirewallFunctionRequest, options?: ConfigurationOptions): Promise<PaginatedFirewallFunctionInstanceList> {
        return this.api.listFirewallFunction(param.firewallId, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param param the request object
     */
    public partialUpdateFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiPartialUpdateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        return this.api.partialUpdateFirewallFunctionWithHttpInfo(param.firewallId, param.functionId, param.patchedFirewallFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param param the request object
     */
    public partialUpdateFirewallFunction(param: FirewallsFunctionApiPartialUpdateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        return this.api.partialUpdateFirewallFunction(param.firewallId, param.functionId, param.patchedFirewallFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param param the request object
     */
    public retrieveFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiRetrieveFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        return this.api.retrieveFirewallFunctionWithHttpInfo(param.firewallId, param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param param the request object
     */
    public retrieveFirewallFunction(param: FirewallsFunctionApiRetrieveFirewallFunctionRequest, options?: ConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        return this.api.retrieveFirewallFunction(param.firewallId, param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param param the request object
     */
    public updateFirewallFunctionWithHttpInfo(param: FirewallsFunctionApiUpdateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallFunctionInstanceResponse>> {
        return this.api.updateFirewallFunctionWithHttpInfo(param.firewallId, param.functionId, param.firewallFunctionInstanceRequest,  options).toPromise();
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param param the request object
     */
    public updateFirewallFunction(param: FirewallsFunctionApiUpdateFirewallFunctionRequest, options?: ConfigurationOptions): Promise<FirewallFunctionInstanceResponse> {
        return this.api.updateFirewallFunction(param.firewallId, param.functionId, param.firewallFunctionInstanceRequest,  options).toPromise();
    }

}

import { ObservableFirewallsRulesEngineApi } from "./ObservableAPI";
import { FirewallsRulesEngineApiRequestFactory, FirewallsRulesEngineApiResponseProcessor} from "../apis/FirewallsRulesEngineApi";

export interface FirewallsRulesEngineApiCreateFirewallRuleRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApicreateFirewallRule
     */
    firewallId: number
    /**
     * 
     * @type FirewallRuleRequest
     * @memberof FirewallsRulesEngineApicreateFirewallRule
     */
    firewallRuleRequest: FirewallRuleRequest
}

export interface FirewallsRulesEngineApiDeleteFirewallRuleRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApideleteFirewallRule
     */
    firewallId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApideleteFirewallRule
     */
    requestRuleId: number
}

export interface FirewallsRulesEngineApiListFirewallRulesRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    firewallId: number
    /**
     * Filter by description (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    description?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    name?: string
    /**
     * Filter by order (greater than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    orderGte?: number
    /**
     * Filter by order (less than or equal).
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    orderLte?: number
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApilistFirewallRules
     */
    search?: string
}

export interface FirewallsRulesEngineApiOrderFirewallRulesRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApiorderFirewallRules
     */
    firewallId: number
    /**
     * 
     * @type FirewallRuleEngineOrderRequest
     * @memberof FirewallsRulesEngineApiorderFirewallRules
     */
    firewallRuleEngineOrderRequest: FirewallRuleEngineOrderRequest
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApiorderFirewallRules
     */
    search?: string
}

export interface FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApipartialUpdateFirewallRule
     */
    firewallId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApipartialUpdateFirewallRule
     */
    requestRuleId: number
    /**
     * 
     * @type PatchedFirewallRuleRequest
     * @memberof FirewallsRulesEngineApipartialUpdateFirewallRule
     */
    patchedFirewallRuleRequest?: PatchedFirewallRuleRequest
}

export interface FirewallsRulesEngineApiRetrieveFirewallRuleRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApiretrieveFirewallRule
     */
    firewallId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApiretrieveFirewallRule
     */
    requestRuleId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FirewallsRulesEngineApiretrieveFirewallRule
     */
    fields?: string
}

export interface FirewallsRulesEngineApiUpdateFirewallRuleRequest {
    /**
     * A unique integer value identifying the firewall.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApiupdateFirewallRule
     */
    firewallId: number
    /**
     * A unique integer value identifying the request rule.
     * Defaults to: undefined
     * @type number
     * @memberof FirewallsRulesEngineApiupdateFirewallRule
     */
    requestRuleId: number
    /**
     * 
     * @type FirewallRuleRequest
     * @memberof FirewallsRulesEngineApiupdateFirewallRule
     */
    firewallRuleRequest: FirewallRuleRequest
}

export class ObjectFirewallsRulesEngineApi {
    private api: ObservableFirewallsRulesEngineApi

    public constructor(configuration: Configuration, requestFactory?: FirewallsRulesEngineApiRequestFactory, responseProcessor?: FirewallsRulesEngineApiResponseProcessor) {
        this.api = new ObservableFirewallsRulesEngineApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param param the request object
     */
    public createFirewallRuleWithHttpInfo(param: FirewallsRulesEngineApiCreateFirewallRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        return this.api.createFirewallRuleWithHttpInfo(param.firewallId, param.firewallRuleRequest,  options).toPromise();
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param param the request object
     */
    public createFirewallRule(param: FirewallsRulesEngineApiCreateFirewallRuleRequest, options?: ConfigurationOptions): Promise<FirewallRuleResponse> {
        return this.api.createFirewallRule(param.firewallId, param.firewallRuleRequest,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param param the request object
     */
    public deleteFirewallRuleWithHttpInfo(param: FirewallsRulesEngineApiDeleteFirewallRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteFirewallRuleWithHttpInfo(param.firewallId, param.requestRuleId,  options).toPromise();
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param param the request object
     */
    public deleteFirewallRule(param: FirewallsRulesEngineApiDeleteFirewallRuleRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteFirewallRule(param.firewallId, param.requestRuleId,  options).toPromise();
    }

    /**
     * List all Rules for a specific Firewall owned by your account.
     * List Firewall Rules
     * @param param the request object
     */
    public listFirewallRulesWithHttpInfo(param: FirewallsRulesEngineApiListFirewallRulesRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedFirewallRuleList>> {
        return this.api.listFirewallRulesWithHttpInfo(param.firewallId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Rules for a specific Firewall owned by your account.
     * List Firewall Rules
     * @param param the request object
     */
    public listFirewallRules(param: FirewallsRulesEngineApiListFirewallRulesRequest, options?: ConfigurationOptions): Promise<PaginatedFirewallRuleList> {
        return this.api.listFirewallRules(param.firewallId, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.orderGte, param.orderLte, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param param the request object
     */
    public orderFirewallRulesWithHttpInfo(param: FirewallsRulesEngineApiOrderFirewallRulesRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedFirewallRuleList>> {
        return this.api.orderFirewallRulesWithHttpInfo(param.firewallId, param.firewallRuleEngineOrderRequest, param.search,  options).toPromise();
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param param the request object
     */
    public orderFirewallRules(param: FirewallsRulesEngineApiOrderFirewallRulesRequest, options?: ConfigurationOptions): Promise<PaginatedFirewallRuleList> {
        return this.api.orderFirewallRules(param.firewallId, param.firewallRuleEngineOrderRequest, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param param the request object
     */
    public partialUpdateFirewallRuleWithHttpInfo(param: FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        return this.api.partialUpdateFirewallRuleWithHttpInfo(param.firewallId, param.requestRuleId, param.patchedFirewallRuleRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param param the request object
     */
    public partialUpdateFirewallRule(param: FirewallsRulesEngineApiPartialUpdateFirewallRuleRequest, options?: ConfigurationOptions): Promise<FirewallRuleResponse> {
        return this.api.partialUpdateFirewallRule(param.firewallId, param.requestRuleId, param.patchedFirewallRuleRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param param the request object
     */
    public retrieveFirewallRuleWithHttpInfo(param: FirewallsRulesEngineApiRetrieveFirewallRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        return this.api.retrieveFirewallRuleWithHttpInfo(param.firewallId, param.requestRuleId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param param the request object
     */
    public retrieveFirewallRule(param: FirewallsRulesEngineApiRetrieveFirewallRuleRequest, options?: ConfigurationOptions): Promise<FirewallRuleResponse> {
        return this.api.retrieveFirewallRule(param.firewallId, param.requestRuleId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param param the request object
     */
    public updateFirewallRuleWithHttpInfo(param: FirewallsRulesEngineApiUpdateFirewallRuleRequest, options?: ConfigurationOptions): Promise<HttpInfo<FirewallRuleResponse>> {
        return this.api.updateFirewallRuleWithHttpInfo(param.firewallId, param.requestRuleId, param.firewallRuleRequest,  options).toPromise();
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param param the request object
     */
    public updateFirewallRule(param: FirewallsRulesEngineApiUpdateFirewallRuleRequest, options?: ConfigurationOptions): Promise<FirewallRuleResponse> {
        return this.api.updateFirewallRule(param.firewallId, param.requestRuleId, param.firewallRuleRequest,  options).toPromise();
    }

}

import { ObservableFunctionsApi } from "./ObservableAPI";
import { FunctionsApiRequestFactory, FunctionsApiResponseProcessor} from "../apis/FunctionsApi";

export interface FunctionsApiCreateFunctionRequest {
    /**
     * 
     * @type FunctionsRequest
     * @memberof FunctionsApicreateFunction
     */
    functionsRequest: FunctionsRequest
}

export interface FunctionsApiDeleteFunctionRequest {
    /**
     * A unique integer value identifying the function.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApideleteFunction
     */
    functionId: number
}

export interface FunctionsApiListFunctionsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof FunctionsApilistFunctions
     */
    active?: boolean
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApilistFunctions
     */
    id?: number
    /**
     * Filter by language (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    languageIn?: string
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FunctionsApilistFunctions
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof FunctionsApilistFunctions
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApilistFunctions
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApilistFunctions
     */
    pageSize?: number
    /**
     * Filter by runtime environment (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    runtimeEnvironmentIn?: string
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApilistFunctions
     */
    search?: string
}

export interface FunctionsApiPartialUpdateFunctionRequest {
    /**
     * A unique integer value identifying the function.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApipartialUpdateFunction
     */
    functionId: number
    /**
     * 
     * @type PatchedFunctionsRequest
     * @memberof FunctionsApipartialUpdateFunction
     */
    patchedFunctionsRequest?: PatchedFunctionsRequest
}

export interface FunctionsApiRetrieveFunctionRequest {
    /**
     * A unique integer value identifying the function.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApiretrieveFunction
     */
    functionId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof FunctionsApiretrieveFunction
     */
    fields?: string
}

export interface FunctionsApiUpdateFunctionRequest {
    /**
     * A unique integer value identifying the function.
     * Defaults to: undefined
     * @type number
     * @memberof FunctionsApiupdateFunction
     */
    functionId: number
    /**
     * 
     * @type FunctionsRequest
     * @memberof FunctionsApiupdateFunction
     */
    functionsRequest: FunctionsRequest
}

export class ObjectFunctionsApi {
    private api: ObservableFunctionsApi

    public constructor(configuration: Configuration, requestFactory?: FunctionsApiRequestFactory, responseProcessor?: FunctionsApiResponseProcessor) {
        this.api = new ObservableFunctionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param param the request object
     */
    public createFunctionWithHttpInfo(param: FunctionsApiCreateFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        return this.api.createFunctionWithHttpInfo(param.functionsRequest,  options).toPromise();
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param param the request object
     */
    public createFunction(param: FunctionsApiCreateFunctionRequest, options?: ConfigurationOptions): Promise<FunctionResponse> {
        return this.api.createFunction(param.functionsRequest,  options).toPromise();
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param param the request object
     */
    public deleteFunctionWithHttpInfo(param: FunctionsApiDeleteFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteFunctionWithHttpInfo(param.functionId,  options).toPromise();
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param param the request object
     */
    public deleteFunction(param: FunctionsApiDeleteFunctionRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteFunction(param.functionId,  options).toPromise();
    }

    /**
     * List all Functions owned by your account.
     * List Functions
     * @param param the request object
     */
    public listFunctionsWithHttpInfo(param: FunctionsApiListFunctionsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedEdgeFunctionList>> {
        return this.api.listFunctionsWithHttpInfo(param.active, param.fields, param.id, param.languageIn, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.runtimeEnvironmentIn, param.search,  options).toPromise();
    }

    /**
     * List all Functions owned by your account.
     * List Functions
     * @param param the request object
     */
    public listFunctions(param: FunctionsApiListFunctionsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedEdgeFunctionList> {
        return this.api.listFunctions(param.active, param.fields, param.id, param.languageIn, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.runtimeEnvironmentIn, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param param the request object
     */
    public partialUpdateFunctionWithHttpInfo(param: FunctionsApiPartialUpdateFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        return this.api.partialUpdateFunctionWithHttpInfo(param.functionId, param.patchedFunctionsRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param param the request object
     */
    public partialUpdateFunction(param: FunctionsApiPartialUpdateFunctionRequest, options?: ConfigurationOptions): Promise<FunctionResponse> {
        return this.api.partialUpdateFunction(param.functionId, param.patchedFunctionsRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param param the request object
     */
    public retrieveFunctionWithHttpInfo(param: FunctionsApiRetrieveFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        return this.api.retrieveFunctionWithHttpInfo(param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param param the request object
     */
    public retrieveFunction(param: FunctionsApiRetrieveFunctionRequest, options?: ConfigurationOptions): Promise<FunctionResponse> {
        return this.api.retrieveFunction(param.functionId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param param the request object
     */
    public updateFunctionWithHttpInfo(param: FunctionsApiUpdateFunctionRequest, options?: ConfigurationOptions): Promise<HttpInfo<FunctionResponse>> {
        return this.api.updateFunctionWithHttpInfo(param.functionId, param.functionsRequest,  options).toPromise();
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param param the request object
     */
    public updateFunction(param: FunctionsApiUpdateFunctionRequest, options?: ConfigurationOptions): Promise<FunctionResponse> {
        return this.api.updateFunction(param.functionId, param.functionsRequest,  options).toPromise();
    }

}

import { ObservableNetworkListsApi } from "./ObservableAPI";
import { NetworkListsApiRequestFactory, NetworkListsApiResponseProcessor} from "../apis/NetworkListsApi";

export interface NetworkListsApiCreateNetworkListRequest {
    /**
     * 
     * @type NetworkListRequest
     * @memberof NetworkListsApicreateNetworkList
     */
    networkListRequest: NetworkListRequest
}

export interface NetworkListsApiDeleteNetworkListRequest {
    /**
     * A unique integer value identifying the network list.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApideleteNetworkList
     */
    networkListId: number
}

export interface NetworkListsApiListNetworkListsRequest {
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApilistNetworkLists
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof NetworkListsApilistNetworkLists
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof NetworkListsApilistNetworkLists
     */
    lastModifiedLte?: Date
    /**
     * Filter by list type (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    listTypeIn?: string
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApilistNetworkLists
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApilistNetworkLists
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistNetworkLists
     */
    search?: string
}

export interface NetworkListsApiListOriginShieldIpsRequest {
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApilistOriginShieldIps
     */
    fields?: string
}

export interface NetworkListsApiPartialUpdateNetworkListRequest {
    /**
     * A unique integer value identifying the network list.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApipartialUpdateNetworkList
     */
    networkListId: number
    /**
     * 
     * @type PatchedNetworkListRequest
     * @memberof NetworkListsApipartialUpdateNetworkList
     */
    patchedNetworkListRequest?: PatchedNetworkListRequest
}

export interface NetworkListsApiRetrieveNetworkListRequest {
    /**
     * A unique integer value identifying the network list.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApiretrieveNetworkList
     */
    networkListId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof NetworkListsApiretrieveNetworkList
     */
    fields?: string
    /**
     * Filter by IPv4. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * Defaults to: undefined
     * @type boolean
     * @memberof NetworkListsApiretrieveNetworkList
     */
    ipv4?: boolean
    /**
     * Filter by IPv6. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * Defaults to: undefined
     * @type boolean
     * @memberof NetworkListsApiretrieveNetworkList
     */
    ipv6?: boolean
}

export interface NetworkListsApiUpdateNetworkListRequest {
    /**
     * A unique integer value identifying the network list.
     * Defaults to: undefined
     * @type number
     * @memberof NetworkListsApiupdateNetworkList
     */
    networkListId: number
    /**
     * 
     * @type NetworkListRequest
     * @memberof NetworkListsApiupdateNetworkList
     */
    networkListRequest: NetworkListRequest
}

export class ObjectNetworkListsApi {
    private api: ObservableNetworkListsApi

    public constructor(configuration: Configuration, requestFactory?: NetworkListsApiRequestFactory, responseProcessor?: NetworkListsApiResponseProcessor) {
        this.api = new ObservableNetworkListsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param param the request object
     */
    public createNetworkListWithHttpInfo(param: NetworkListsApiCreateNetworkListRequest, options?: ConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        return this.api.createNetworkListWithHttpInfo(param.networkListRequest,  options).toPromise();
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param param the request object
     */
    public createNetworkList(param: NetworkListsApiCreateNetworkListRequest, options?: ConfigurationOptions): Promise<NetworkListResponse> {
        return this.api.createNetworkList(param.networkListRequest,  options).toPromise();
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param param the request object
     */
    public deleteNetworkListWithHttpInfo(param: NetworkListsApiDeleteNetworkListRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteNetworkListWithHttpInfo(param.networkListId,  options).toPromise();
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param param the request object
     */
    public deleteNetworkList(param: NetworkListsApiDeleteNetworkListRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteNetworkList(param.networkListId,  options).toPromise();
    }

    /**
     * List all Network Lists owned by your account.
     * List Network Lists
     * @param param the request object
     */
    public listNetworkListsWithHttpInfo(param: NetworkListsApiListNetworkListsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedNetworkListSummaryList>> {
        return this.api.listNetworkListsWithHttpInfo(param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.listTypeIn, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Network Lists owned by your account.
     * List Network Lists
     * @param param the request object
     */
    public listNetworkLists(param: NetworkListsApiListNetworkListsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedNetworkListSummaryList> {
        return this.api.listNetworkLists(param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.listTypeIn, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param param the request object
     */
    public listOriginShieldIpsWithHttpInfo(param: NetworkListsApiListOriginShieldIpsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<NetworkListOriginShieldIPsResponse>> {
        return this.api.listOriginShieldIpsWithHttpInfo(param.fields,  options).toPromise();
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param param the request object
     */
    public listOriginShieldIps(param: NetworkListsApiListOriginShieldIpsRequest = {}, options?: ConfigurationOptions): Promise<NetworkListOriginShieldIPsResponse> {
        return this.api.listOriginShieldIps(param.fields,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param param the request object
     */
    public partialUpdateNetworkListWithHttpInfo(param: NetworkListsApiPartialUpdateNetworkListRequest, options?: ConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        return this.api.partialUpdateNetworkListWithHttpInfo(param.networkListId, param.patchedNetworkListRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param param the request object
     */
    public partialUpdateNetworkList(param: NetworkListsApiPartialUpdateNetworkListRequest, options?: ConfigurationOptions): Promise<NetworkListResponse> {
        return this.api.partialUpdateNetworkList(param.networkListId, param.patchedNetworkListRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param param the request object
     */
    public retrieveNetworkListWithHttpInfo(param: NetworkListsApiRetrieveNetworkListRequest, options?: ConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        return this.api.retrieveNetworkListWithHttpInfo(param.networkListId, param.fields, param.ipv4, param.ipv6,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param param the request object
     */
    public retrieveNetworkList(param: NetworkListsApiRetrieveNetworkListRequest, options?: ConfigurationOptions): Promise<NetworkListResponse> {
        return this.api.retrieveNetworkList(param.networkListId, param.fields, param.ipv4, param.ipv6,  options).toPromise();
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param param the request object
     */
    public updateNetworkListWithHttpInfo(param: NetworkListsApiUpdateNetworkListRequest, options?: ConfigurationOptions): Promise<HttpInfo<NetworkListResponse>> {
        return this.api.updateNetworkListWithHttpInfo(param.networkListId, param.networkListRequest,  options).toPromise();
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param param the request object
     */
    public updateNetworkList(param: NetworkListsApiUpdateNetworkListRequest, options?: ConfigurationOptions): Promise<NetworkListResponse> {
        return this.api.updateNetworkList(param.networkListId, param.networkListRequest,  options).toPromise();
    }

}

import { ObservablePurgeApi } from "./ObservableAPI";
import { PurgeApiRequestFactory, PurgeApiResponseProcessor} from "../apis/PurgeApi";

export interface PurgeApiCreatePurgeRequestRequest {
    /**
     * type of purge: URL, Wildcard or Cachekey
     * Defaults to: undefined
     * @type &#39;cachekey&#39; | &#39;url&#39; | &#39;wildcard&#39;
     * @memberof PurgeApicreatePurgeRequest
     */
    purgeType: 'cachekey' | 'url' | 'wildcard'
    /**
     * 
     * @type PurgeRequest
     * @memberof PurgeApicreatePurgeRequest
     */
    purgeRequest: PurgeRequest
}

export class ObjectPurgeApi {
    private api: ObservablePurgeApi

    public constructor(configuration: Configuration, requestFactory?: PurgeApiRequestFactory, responseProcessor?: PurgeApiResponseProcessor) {
        this.api = new ObservablePurgeApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param param the request object
     */
    public createPurgeRequestWithHttpInfo(param: PurgeApiCreatePurgeRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<PurgeResponse>> {
        return this.api.createPurgeRequestWithHttpInfo(param.purgeType, param.purgeRequest,  options).toPromise();
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param param the request object
     */
    public createPurgeRequest(param: PurgeApiCreatePurgeRequestRequest, options?: ConfigurationOptions): Promise<PurgeResponse> {
        return this.api.createPurgeRequest(param.purgeType, param.purgeRequest,  options).toPromise();
    }

}

import { ObservableSQLDatabaseApi } from "./ObservableAPI";
import { SQLDatabaseApiRequestFactory, SQLDatabaseApiResponseProcessor} from "../apis/SQLDatabaseApi";

export interface SQLDatabaseApiCreateDatabaseRequest {
    /**
     * 
     * @type DatabaseRequest
     * @memberof SQLDatabaseApicreateDatabase
     */
    databaseRequest: DatabaseRequest
}

export interface SQLDatabaseApiDeleteDatabaseRequest {
    /**
     * A unique integer value identifying this database.
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApideleteDatabase
     */
    databaseId: number
}

export interface SQLDatabaseApiExecuteQueryRequest {
    /**
     * A unique integer value identifying this database.
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApiexecuteQuery
     */
    databaseId: number
    /**
     * 
     * @type SQLStatementsRequest
     * @memberof SQLDatabaseApiexecuteQuery
     */
    sQLStatementsRequest: SQLStatementsRequest
}

export interface SQLDatabaseApiListDatabasesRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof SQLDatabaseApilistDatabases
     */
    active?: boolean
    /**
     * Filter by created_at (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof SQLDatabaseApilistDatabases
     */
    createdAtGte?: Date
    /**
     * Filter by created_at (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof SQLDatabaseApilistDatabases
     */
    createdAtLte?: Date
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApilistDatabases
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    lastEditor?: string
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApilistDatabases
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApilistDatabases
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    search?: string
    /**
     * Filter by status (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApilistDatabases
     */
    status?: string
    /**
     * Filter by updated_at (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof SQLDatabaseApilistDatabases
     */
    updatedAtGte?: Date
    /**
     * Filter by updated_at (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof SQLDatabaseApilistDatabases
     */
    updatedAtLte?: Date
}

export interface SQLDatabaseApiRetrieveDatabaseRequest {
    /**
     * A unique integer value identifying this database.
     * Defaults to: undefined
     * @type number
     * @memberof SQLDatabaseApiretrieveDatabase
     */
    databaseId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof SQLDatabaseApiretrieveDatabase
     */
    fields?: string
}

export class ObjectSQLDatabaseApi {
    private api: ObservableSQLDatabaseApi

    public constructor(configuration: Configuration, requestFactory?: SQLDatabaseApiRequestFactory, responseProcessor?: SQLDatabaseApiResponseProcessor) {
        this.api = new ObservableSQLDatabaseApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param param the request object
     */
    public createDatabaseWithHttpInfo(param: SQLDatabaseApiCreateDatabaseRequest, options?: ConfigurationOptions): Promise<HttpInfo<DatabaseDetailResponse>> {
        return this.api.createDatabaseWithHttpInfo(param.databaseRequest,  options).toPromise();
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param param the request object
     */
    public createDatabase(param: SQLDatabaseApiCreateDatabaseRequest, options?: ConfigurationOptions): Promise<DatabaseDetailResponse> {
        return this.api.createDatabase(param.databaseRequest,  options).toPromise();
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param param the request object
     */
    public deleteDatabaseWithHttpInfo(param: SQLDatabaseApiDeleteDatabaseRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteDatabaseWithHttpInfo(param.databaseId,  options).toPromise();
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param param the request object
     */
    public deleteDatabase(param: SQLDatabaseApiDeleteDatabaseRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteDatabase(param.databaseId,  options).toPromise();
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param param the request object
     */
    public executeQueryWithHttpInfo(param: SQLDatabaseApiExecuteQueryRequest, options?: ConfigurationOptions): Promise<HttpInfo<SQLResultResponse>> {
        return this.api.executeQueryWithHttpInfo(param.databaseId, param.sQLStatementsRequest,  options).toPromise();
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param param the request object
     */
    public executeQuery(param: SQLDatabaseApiExecuteQueryRequest, options?: ConfigurationOptions): Promise<SQLResultResponse> {
        return this.api.executeQuery(param.databaseId, param.sQLStatementsRequest,  options).toPromise();
    }

    /**
     * List all databases owned by your account.
     * List databases
     * @param param the request object
     */
    public listDatabasesWithHttpInfo(param: SQLDatabaseApiListDatabasesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedDatabaseDetailList>> {
        return this.api.listDatabasesWithHttpInfo(param.active, param.createdAtGte, param.createdAtLte, param.fields, param.id, param.lastEditor, param.name, param.ordering, param.page, param.pageSize, param.search, param.status, param.updatedAtGte, param.updatedAtLte,  options).toPromise();
    }

    /**
     * List all databases owned by your account.
     * List databases
     * @param param the request object
     */
    public listDatabases(param: SQLDatabaseApiListDatabasesRequest = {}, options?: ConfigurationOptions): Promise<PaginatedDatabaseDetailList> {
        return this.api.listDatabases(param.active, param.createdAtGte, param.createdAtLte, param.fields, param.id, param.lastEditor, param.name, param.ordering, param.page, param.pageSize, param.search, param.status, param.updatedAtGte, param.updatedAtLte,  options).toPromise();
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param param the request object
     */
    public retrieveDatabaseWithHttpInfo(param: SQLDatabaseApiRetrieveDatabaseRequest, options?: ConfigurationOptions): Promise<HttpInfo<DatabaseDetailResponse>> {
        return this.api.retrieveDatabaseWithHttpInfo(param.databaseId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param param the request object
     */
    public retrieveDatabase(param: SQLDatabaseApiRetrieveDatabaseRequest, options?: ConfigurationOptions): Promise<DatabaseDetailResponse> {
        return this.api.retrieveDatabase(param.databaseId, param.fields,  options).toPromise();
    }

}

import { ObservableStorageBucketsApi } from "./ObservableAPI";
import { StorageBucketsApiRequestFactory, StorageBucketsApiResponseProcessor} from "../apis/StorageBucketsApi";

export interface StorageBucketsApiCreateBucketRequest {
    /**
     * 
     * @type BucketCreateRequest
     * @memberof StorageBucketsApicreateBucket
     */
    bucketCreateRequest: BucketCreateRequest
}

export interface StorageBucketsApiDeleteBucketRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApideleteBucket
     */
    bucketName: string
}

export interface StorageBucketsApiListBucketsRequest {
    /**
     * Filter by bucket (exact match).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    bucket?: string
    /**
     * Filter by creation date (exact match).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    created?: Date
    /**
     * Filter by creation date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    createdGte?: Date
    /**
     * Filter by creation date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    createdLte?: Date
    /**
     * Filter by description (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    description?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    fields?: string
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    lastEditor?: string
    /**
     * Filter by last modified date (exact match).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    lastModified?: Date
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof StorageBucketsApilistBuckets
     */
    lastModifiedLte?: Date
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof StorageBucketsApilistBuckets
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof StorageBucketsApilistBuckets
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    search?: string
    /**
     * Filter by status (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    status?: string
    /**
     * Filter by workloads access (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApilistBuckets
     */
    workloadsAccess?: string
}

export interface StorageBucketsApiRetrieveBucketRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApiretrieveBucket
     */
    bucketName: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApiretrieveBucket
     */
    fields?: string
}

export interface StorageBucketsApiUpdateBucketRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageBucketsApiupdateBucket
     */
    bucketName: string
    /**
     * 
     * @type PatchedBucketRequest
     * @memberof StorageBucketsApiupdateBucket
     */
    patchedBucketRequest?: PatchedBucketRequest
}

export class ObjectStorageBucketsApi {
    private api: ObservableStorageBucketsApi

    public constructor(configuration: Configuration, requestFactory?: StorageBucketsApiRequestFactory, responseProcessor?: StorageBucketsApiResponseProcessor) {
        this.api = new ObservableStorageBucketsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param param the request object
     */
    public createBucketWithHttpInfo(param: StorageBucketsApiCreateBucketRequest, options?: ConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        return this.api.createBucketWithHttpInfo(param.bucketCreateRequest,  options).toPromise();
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param param the request object
     */
    public createBucket(param: StorageBucketsApiCreateBucketRequest, options?: ConfigurationOptions): Promise<BucketCreateResponse> {
        return this.api.createBucket(param.bucketCreateRequest,  options).toPromise();
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param param the request object
     */
    public deleteBucketWithHttpInfo(param: StorageBucketsApiDeleteBucketRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteBucketWithHttpInfo(param.bucketName,  options).toPromise();
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param param the request object
     */
    public deleteBucket(param: StorageBucketsApiDeleteBucketRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteBucket(param.bucketName,  options).toPromise();
    }

    /**
     * List all buckets.
     * List buckets
     * @param param the request object
     */
    public listBucketsWithHttpInfo(param: StorageBucketsApiListBucketsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedBucketList>> {
        return this.api.listBucketsWithHttpInfo(param.bucket, param.created, param.createdGte, param.createdLte, param.description, param.fields, param.lastEditor, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search, param.status, param.workloadsAccess,  options).toPromise();
    }

    /**
     * List all buckets.
     * List buckets
     * @param param the request object
     */
    public listBuckets(param: StorageBucketsApiListBucketsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedBucketList> {
        return this.api.listBuckets(param.bucket, param.created, param.createdGte, param.createdLte, param.description, param.fields, param.lastEditor, param.lastModified, param.lastModifiedGte, param.lastModifiedLte, param.name, param.ordering, param.page, param.pageSize, param.search, param.status, param.workloadsAccess,  options).toPromise();
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param param the request object
     */
    public retrieveBucketWithHttpInfo(param: StorageBucketsApiRetrieveBucketRequest, options?: ConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        return this.api.retrieveBucketWithHttpInfo(param.bucketName, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param param the request object
     */
    public retrieveBucket(param: StorageBucketsApiRetrieveBucketRequest, options?: ConfigurationOptions): Promise<BucketCreateResponse> {
        return this.api.retrieveBucket(param.bucketName, param.fields,  options).toPromise();
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param param the request object
     */
    public updateBucketWithHttpInfo(param: StorageBucketsApiUpdateBucketRequest, options?: ConfigurationOptions): Promise<HttpInfo<BucketCreateResponse>> {
        return this.api.updateBucketWithHttpInfo(param.bucketName, param.patchedBucketRequest,  options).toPromise();
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param param the request object
     */
    public updateBucket(param: StorageBucketsApiUpdateBucketRequest, options?: ConfigurationOptions): Promise<BucketCreateResponse> {
        return this.api.updateBucket(param.bucketName, param.patchedBucketRequest,  options).toPromise();
    }

}

import { ObservableStorageObjectsApi } from "./ObservableAPI";
import { StorageObjectsApiRequestFactory, StorageObjectsApiResponseProcessor} from "../apis/StorageObjectsApi";

export interface StorageObjectsApiCopyObjectKeyRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicopyObjectKey
     */
    bucketName: string
    /**
     * The key/path of the destination object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicopyObjectKey
     */
    newObjectKey: string
    /**
     * The key/path of the source object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicopyObjectKey
     */
    objectKey: string
    /**
     * 
     * @type any
     * @memberof StorageObjectsApicopyObjectKey
     */
    body?: any
}

export interface StorageObjectsApiCreateObjectKeyRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicreateObjectKey
     */
    bucketName: string
    /**
     * The key/path of the object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicreateObjectKey
     */
    objectKey: string
    /**
     * The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApicreateObjectKey
     */
    storageContentType?: string
    /**
     * 
     * @type HttpFile
     * @memberof StorageObjectsApicreateObjectKey
     */
    body?: HttpFile
}

export interface StorageObjectsApiDeleteObjectKeyRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApideleteObjectKey
     */
    bucketName: string
    /**
     * The key/path of the object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApideleteObjectKey
     */
    objectKey: string
}

export interface StorageObjectsApiDownloadObjectRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApidownloadObject
     */
    bucketName: string
    /**
     * The key/path of the object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApidownloadObject
     */
    objectKey: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApidownloadObject
     */
    fields?: string
}

export interface StorageObjectsApiListObjectsRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApilistObjects
     */
    bucketName: string
    /**
     * If true, lists objects recursively. If false, lists only the first level using Delimiter&#x3D;\&#39;/\&#39; (default: true).
     * Defaults to: true
     * @type boolean
     * @memberof StorageObjectsApilistObjects
     */
    allLevels?: boolean
    /**
     * A continuation token for the next page of records.
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApilistObjects
     */
    continuationToken?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApilistObjects
     */
    fields?: string
    /**
     * Number of results to be returned on the page. Limited to 1000 objects.
     * Defaults to: undefined
     * @type number
     * @memberof StorageObjectsApilistObjects
     */
    maxObjectCount?: number
    /**
     * Filter objects by key prefix. If empty, lists from the bucket root (default: empty).
     * Defaults to: &#39;&#39;
     * @type string
     * @memberof StorageObjectsApilistObjects
     */
    prefix?: string
}

export interface StorageObjectsApiUpdateObjectKeyRequest {
    /**
     * The name of the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApiupdateObjectKey
     */
    bucketName: string
    /**
     * The key/path of the object within the bucket
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApiupdateObjectKey
     */
    objectKey: string
    /**
     * The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * Defaults to: undefined
     * @type string
     * @memberof StorageObjectsApiupdateObjectKey
     */
    storageContentType?: string
    /**
     * 
     * @type HttpFile
     * @memberof StorageObjectsApiupdateObjectKey
     */
    body?: HttpFile
}

export class ObjectStorageObjectsApi {
    private api: ObservableStorageObjectsApi

    public constructor(configuration: Configuration, requestFactory?: StorageObjectsApiRequestFactory, responseProcessor?: StorageObjectsApiResponseProcessor) {
        this.api = new ObservableStorageObjectsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param param the request object
     */
    public copyObjectKeyWithHttpInfo(param: StorageObjectsApiCopyObjectKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<any>> {
        return this.api.copyObjectKeyWithHttpInfo(param.bucketName, param.newObjectKey, param.objectKey, param.body,  options).toPromise();
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param param the request object
     */
    public copyObjectKey(param: StorageObjectsApiCopyObjectKeyRequest, options?: ConfigurationOptions): Promise<any> {
        return this.api.copyObjectKey(param.bucketName, param.newObjectKey, param.objectKey, param.body,  options).toPromise();
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param param the request object
     */
    public createObjectKeyWithHttpInfo(param: StorageObjectsApiCreateObjectKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        return this.api.createObjectKeyWithHttpInfo(param.bucketName, param.objectKey, param.storageContentType, param.body,  options).toPromise();
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param param the request object
     */
    public createObjectKey(param: StorageObjectsApiCreateObjectKeyRequest, options?: ConfigurationOptions): Promise<SuccessObjectOperationAsync | SuccessObjectOperation> {
        return this.api.createObjectKey(param.bucketName, param.objectKey, param.storageContentType, param.body,  options).toPromise();
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param param the request object
     */
    public deleteObjectKeyWithHttpInfo(param: StorageObjectsApiDeleteObjectKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteResponse>> {
        return this.api.deleteObjectKeyWithHttpInfo(param.bucketName, param.objectKey,  options).toPromise();
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param param the request object
     */
    public deleteObjectKey(param: StorageObjectsApiDeleteObjectKeyRequest, options?: ConfigurationOptions): Promise<DeleteResponse> {
        return this.api.deleteObjectKey(param.bucketName, param.objectKey,  options).toPromise();
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param param the request object
     */
    public downloadObjectWithHttpInfo(param: StorageObjectsApiDownloadObjectRequest, options?: ConfigurationOptions): Promise<HttpInfo<HttpFile>> {
        return this.api.downloadObjectWithHttpInfo(param.bucketName, param.objectKey, param.fields,  options).toPromise();
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param param the request object
     */
    public downloadObject(param: StorageObjectsApiDownloadObjectRequest, options?: ConfigurationOptions): Promise<HttpFile> {
        return this.api.downloadObject(param.bucketName, param.objectKey, param.fields,  options).toPromise();
    }

    /**
     * List objects from bucket
     * List objects from bucket
     * @param param the request object
     */
    public listObjectsWithHttpInfo(param: StorageObjectsApiListObjectsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ResponseBucketObject>> {
        return this.api.listObjectsWithHttpInfo(param.bucketName, param.allLevels, param.continuationToken, param.fields, param.maxObjectCount, param.prefix,  options).toPromise();
    }

    /**
     * List objects from bucket
     * List objects from bucket
     * @param param the request object
     */
    public listObjects(param: StorageObjectsApiListObjectsRequest, options?: ConfigurationOptions): Promise<ResponseBucketObject> {
        return this.api.listObjects(param.bucketName, param.allLevels, param.continuationToken, param.fields, param.maxObjectCount, param.prefix,  options).toPromise();
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param param the request object
     */
    public updateObjectKeyWithHttpInfo(param: StorageObjectsApiUpdateObjectKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        return this.api.updateObjectKeyWithHttpInfo(param.bucketName, param.objectKey, param.storageContentType, param.body,  options).toPromise();
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param param the request object
     */
    public updateObjectKey(param: StorageObjectsApiUpdateObjectKeyRequest, options?: ConfigurationOptions): Promise<SuccessObjectOperationAsync | SuccessObjectOperation> {
        return this.api.updateObjectKey(param.bucketName, param.objectKey, param.storageContentType, param.body,  options).toPromise();
    }

}

import { ObservableWAFsApi } from "./ObservableAPI";
import { WAFsApiRequestFactory, WAFsApiResponseProcessor} from "../apis/WAFsApi";

export interface WAFsApiCloneWafRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApicloneWaf
     */
    wafId: number
    /**
     * 
     * @type CloneWAFRequest
     * @memberof WAFsApicloneWaf
     */
    cloneWAFRequest: CloneWAFRequest
}

export interface WAFsApiCreateWafRequest {
    /**
     * 
     * @type WAFRequest
     * @memberof WAFsApicreateWaf
     */
    wAFRequest: WAFRequest
}

export interface WAFsApiDeleteWafRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApideleteWaf
     */
    wafId: number
}

export interface WAFsApiListWafsRequest {
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsApilistWafs
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApilistWafs
     */
    id?: number
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WAFsApilistWafs
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsApilistWafs
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApilistWafs
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApilistWafs
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsApilistWafs
     */
    search?: string
}

export interface WAFsApiPartialUpdateWafRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApipartialUpdateWaf
     */
    wafId: number
    /**
     * 
     * @type PatchedWAFRequest
     * @memberof WAFsApipartialUpdateWaf
     */
    patchedWAFRequest?: PatchedWAFRequest
}

export interface WAFsApiRetrieveWafRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApiretrieveWaf
     */
    wafId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsApiretrieveWaf
     */
    fields?: string
}

export interface WAFsApiUpdateWafRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsApiupdateWaf
     */
    wafId: number
    /**
     * 
     * @type WAFRequest
     * @memberof WAFsApiupdateWaf
     */
    wAFRequest: WAFRequest
}

export class ObjectWAFsApi {
    private api: ObservableWAFsApi

    public constructor(configuration: Configuration, requestFactory?: WAFsApiRequestFactory, responseProcessor?: WAFsApiResponseProcessor) {
        this.api = new ObservableWAFsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param param the request object
     */
    public cloneWafWithHttpInfo(param: WAFsApiCloneWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        return this.api.cloneWafWithHttpInfo(param.wafId, param.cloneWAFRequest,  options).toPromise();
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param param the request object
     */
    public cloneWaf(param: WAFsApiCloneWafRequest, options?: ConfigurationOptions): Promise<WAFResponse> {
        return this.api.cloneWaf(param.wafId, param.cloneWAFRequest,  options).toPromise();
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param param the request object
     */
    public createWafWithHttpInfo(param: WAFsApiCreateWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        return this.api.createWafWithHttpInfo(param.wAFRequest,  options).toPromise();
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param param the request object
     */
    public createWaf(param: WAFsApiCreateWafRequest, options?: ConfigurationOptions): Promise<WAFResponse> {
        return this.api.createWaf(param.wAFRequest,  options).toPromise();
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param param the request object
     */
    public deleteWafWithHttpInfo(param: WAFsApiDeleteWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteWafWithHttpInfo(param.wafId,  options).toPromise();
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param param the request object
     */
    public deleteWaf(param: WAFsApiDeleteWafRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteWaf(param.wafId,  options).toPromise();
    }

    /**
     * List all WAFs owned by your account.
     * List Web Application Firewalls (WAFs)
     * @param param the request object
     */
    public listWafsWithHttpInfo(param: WAFsApiListWafsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedWAFList>> {
        return this.api.listWafsWithHttpInfo(param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all WAFs owned by your account.
     * List Web Application Firewalls (WAFs)
     * @param param the request object
     */
    public listWafs(param: WAFsApiListWafsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedWAFList> {
        return this.api.listWafs(param.fields, param.id, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param param the request object
     */
    public partialUpdateWafWithHttpInfo(param: WAFsApiPartialUpdateWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        return this.api.partialUpdateWafWithHttpInfo(param.wafId, param.patchedWAFRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param param the request object
     */
    public partialUpdateWaf(param: WAFsApiPartialUpdateWafRequest, options?: ConfigurationOptions): Promise<WAFResponse> {
        return this.api.partialUpdateWaf(param.wafId, param.patchedWAFRequest,  options).toPromise();
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public retrieveWafWithHttpInfo(param: WAFsApiRetrieveWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        return this.api.retrieveWafWithHttpInfo(param.wafId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public retrieveWaf(param: WAFsApiRetrieveWafRequest, options?: ConfigurationOptions): Promise<WAFResponse> {
        return this.api.retrieveWaf(param.wafId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param param the request object
     */
    public updateWafWithHttpInfo(param: WAFsApiUpdateWafRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFResponse>> {
        return this.api.updateWafWithHttpInfo(param.wafId, param.wAFRequest,  options).toPromise();
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param param the request object
     */
    public updateWaf(param: WAFsApiUpdateWafRequest, options?: ConfigurationOptions): Promise<WAFResponse> {
        return this.api.updateWaf(param.wafId, param.wAFRequest,  options).toPromise();
    }

}

import { ObservableWAFsExceptionsApi } from "./ObservableAPI";
import { WAFsExceptionsApiRequestFactory, WAFsExceptionsApiResponseProcessor} from "../apis/WAFsExceptionsApi";

export interface WAFsExceptionsApiCreateWafExceptionRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApicreateWafException
     */
    wafId: number
    /**
     * 
     * @type WAFRuleRequest
     * @memberof WAFsExceptionsApicreateWafException
     */
    wAFRuleRequest: WAFRuleRequest
}

export interface WAFsExceptionsApiDeleteWafExceptionRequest {
    /**
     * A unique integer value identifying the WAF exception.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApideleteWafException
     */
    exceptionId: number
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApideleteWafException
     */
    wafId: number
}

export interface WAFsExceptionsApiListWafExceptionsRequest {
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    wafId: number
    /**
     * Filter by creation date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    createdAtGte?: Date
    /**
     * Filter by creation date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    createdAtLte?: Date
    /**
     * Filter by description (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    description?: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    id?: number
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    lastModifiedLte?: Date
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    pageSize?: number
    /**
     * Filter by path (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    path?: string
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApilistWafExceptions
     */
    search?: string
}

export interface WAFsExceptionsApiPartialUpdateWafExceptionRequest {
    /**
     * A unique integer value identifying the WAF exception.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApipartialUpdateWafException
     */
    exceptionId: number
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApipartialUpdateWafException
     */
    wafId: number
    /**
     * 
     * @type PatchedWAFRuleRequest
     * @memberof WAFsExceptionsApipartialUpdateWafException
     */
    patchedWAFRuleRequest?: PatchedWAFRuleRequest
}

export interface WAFsExceptionsApiRetrieveWafExceptionRequest {
    /**
     * A unique integer value identifying the WAF exception.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApiretrieveWafException
     */
    exceptionId: number
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApiretrieveWafException
     */
    wafId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WAFsExceptionsApiretrieveWafException
     */
    fields?: string
}

export interface WAFsExceptionsApiUpdateWafExceptionRequest {
    /**
     * A unique integer value identifying the WAF exception.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApiupdateWafException
     */
    exceptionId: number
    /**
     * A unique integer value identifying the WAF.
     * Defaults to: undefined
     * @type number
     * @memberof WAFsExceptionsApiupdateWafException
     */
    wafId: number
    /**
     * 
     * @type WAFRuleRequest
     * @memberof WAFsExceptionsApiupdateWafException
     */
    wAFRuleRequest: WAFRuleRequest
}

export class ObjectWAFsExceptionsApi {
    private api: ObservableWAFsExceptionsApi

    public constructor(configuration: Configuration, requestFactory?: WAFsExceptionsApiRequestFactory, responseProcessor?: WAFsExceptionsApiResponseProcessor) {
        this.api = new ObservableWAFsExceptionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public createWafExceptionWithHttpInfo(param: WAFsExceptionsApiCreateWafExceptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        return this.api.createWafExceptionWithHttpInfo(param.wafId, param.wAFRuleRequest,  options).toPromise();
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public createWafException(param: WAFsExceptionsApiCreateWafExceptionRequest, options?: ConfigurationOptions): Promise<WAFRuleResponse> {
        return this.api.createWafException(param.wafId, param.wAFRuleRequest,  options).toPromise();
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public deleteWafExceptionWithHttpInfo(param: WAFsExceptionsApiDeleteWafExceptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteWafExceptionWithHttpInfo(param.exceptionId, param.wafId,  options).toPromise();
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public deleteWafException(param: WAFsExceptionsApiDeleteWafExceptionRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteWafException(param.exceptionId, param.wafId,  options).toPromise();
    }

    /**
     * List all Exceptions associated with a specific WAF owned by your account.
     * List Exceptions for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public listWafExceptionsWithHttpInfo(param: WAFsExceptionsApiListWafExceptionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedWAFRuleList>> {
        return this.api.listWafExceptionsWithHttpInfo(param.wafId, param.createdAtGte, param.createdAtLte, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.ordering, param.page, param.pageSize, param.path, param.search,  options).toPromise();
    }

    /**
     * List all Exceptions associated with a specific WAF owned by your account.
     * List Exceptions for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public listWafExceptions(param: WAFsExceptionsApiListWafExceptionsRequest, options?: ConfigurationOptions): Promise<PaginatedWAFRuleList> {
        return this.api.listWafExceptions(param.wafId, param.createdAtGte, param.createdAtLte, param.description, param.fields, param.id, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.ordering, param.page, param.pageSize, param.path, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public partialUpdateWafExceptionWithHttpInfo(param: WAFsExceptionsApiPartialUpdateWafExceptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        return this.api.partialUpdateWafExceptionWithHttpInfo(param.exceptionId, param.wafId, param.patchedWAFRuleRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public partialUpdateWafException(param: WAFsExceptionsApiPartialUpdateWafExceptionRequest, options?: ConfigurationOptions): Promise<WAFRuleResponse> {
        return this.api.partialUpdateWafException(param.exceptionId, param.wafId, param.patchedWAFRuleRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public retrieveWafExceptionWithHttpInfo(param: WAFsExceptionsApiRetrieveWafExceptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        return this.api.retrieveWafExceptionWithHttpInfo(param.exceptionId, param.wafId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param param the request object
     */
    public retrieveWafException(param: WAFsExceptionsApiRetrieveWafExceptionRequest, options?: ConfigurationOptions): Promise<WAFRuleResponse> {
        return this.api.retrieveWafException(param.exceptionId, param.wafId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public updateWafExceptionWithHttpInfo(param: WAFsExceptionsApiUpdateWafExceptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WAFRuleResponse>> {
        return this.api.updateWafExceptionWithHttpInfo(param.exceptionId, param.wafId, param.wAFRuleRequest,  options).toPromise();
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param param the request object
     */
    public updateWafException(param: WAFsExceptionsApiUpdateWafExceptionRequest, options?: ConfigurationOptions): Promise<WAFRuleResponse> {
        return this.api.updateWafException(param.exceptionId, param.wafId, param.wAFRuleRequest,  options).toPromise();
    }

}

import { ObservableWorkloadsApi } from "./ObservableAPI";
import { WorkloadsApiRequestFactory, WorkloadsApiResponseProcessor} from "../apis/WorkloadsApi";

export interface WorkloadsApiCheckWorkloadDomainAvailabilityRequest {
    /**
     * The domain to check, under the Azion workload suffix.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApicheckWorkloadDomainAvailability
     */
    domain: string
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApicheckWorkloadDomainAvailability
     */
    fields?: string
}

export interface WorkloadsApiCreateWorkloadRequest {
    /**
     * 
     * @type WorkloadRequest
     * @memberof WorkloadsApicreateWorkload
     */
    workloadRequest: WorkloadRequest
}

export interface WorkloadsApiDeleteWorkloadRequest {
    /**
     * A unique integer value identifying the workload.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApideleteWorkload
     */
    workloadId: number
}

export interface WorkloadsApiListWorkloadsRequest {
    /**
     * Filter by active status.
     * Defaults to: undefined
     * @type boolean
     * @memberof WorkloadsApilistWorkloads
     */
    active?: boolean
    /**
     * Filter by digital certificate id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApilistWorkloads
     */
    digitalCertificateId?: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    fields?: string
    /**
     * Filter by id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApilistWorkloads
     */
    id?: number
    /**
     * Filter by infrastructure (accepts comma-separated values).
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    infrastructure?: string
    /**
     * Filter by last editor (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    lastEditor?: string
    /**
     * Filter by last modified date (greater than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WorkloadsApilistWorkloads
     */
    lastModifiedGte?: Date
    /**
     * Filter by last modified date (less than or equal).
     * Defaults to: undefined
     * @type Date
     * @memberof WorkloadsApilistWorkloads
     */
    lastModifiedLte?: Date
    /**
     * Filter by map name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    mapName?: string
    /**
     * Filter by mTLS trusted CA certificate id (accepts comma-separated values).
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApilistWorkloads
     */
    mtlsTrustedCaCertificateId?: number
    /**
     * Filter by name (case-insensitive, partial match).
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    name?: string
    /**
     * Which field to use when ordering the results.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    ordering?: string
    /**
     * A page number within the paginated result set.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApilistWorkloads
     */
    page?: number
    /**
     * A numeric value that indicates the number of items per page.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApilistWorkloads
     */
    pageSize?: number
    /**
     * A search term.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApilistWorkloads
     */
    search?: string
}

export interface WorkloadsApiPartialUpdateWorkloadRequest {
    /**
     * A unique integer value identifying the workload.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApipartialUpdateWorkload
     */
    workloadId: number
    /**
     * 
     * @type PatchedWorkloadRequest
     * @memberof WorkloadsApipartialUpdateWorkload
     */
    patchedWorkloadRequest?: PatchedWorkloadRequest
}

export interface WorkloadsApiRetrieveWorkloadRequest {
    /**
     * A unique integer value identifying the workload.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApiretrieveWorkload
     */
    workloadId: number
    /**
     * Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * Defaults to: undefined
     * @type string
     * @memberof WorkloadsApiretrieveWorkload
     */
    fields?: string
}

export interface WorkloadsApiUpdateWorkloadRequest {
    /**
     * A unique integer value identifying the workload.
     * Defaults to: undefined
     * @type number
     * @memberof WorkloadsApiupdateWorkload
     */
    workloadId: number
    /**
     * 
     * @type WorkloadRequest
     * @memberof WorkloadsApiupdateWorkload
     */
    workloadRequest: WorkloadRequest
}

export class ObjectWorkloadsApi {
    private api: ObservableWorkloadsApi

    public constructor(configuration: Configuration, requestFactory?: WorkloadsApiRequestFactory, responseProcessor?: WorkloadsApiResponseProcessor) {
        this.api = new ObservableWorkloadsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param param the request object
     */
    public checkWorkloadDomainAvailabilityWithHttpInfo(param: WorkloadsApiCheckWorkloadDomainAvailabilityRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadDomainAvailabilityResponse>> {
        return this.api.checkWorkloadDomainAvailabilityWithHttpInfo(param.domain, param.fields,  options).toPromise();
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param param the request object
     */
    public checkWorkloadDomainAvailability(param: WorkloadsApiCheckWorkloadDomainAvailabilityRequest, options?: ConfigurationOptions): Promise<WorkloadDomainAvailabilityResponse> {
        return this.api.checkWorkloadDomainAvailability(param.domain, param.fields,  options).toPromise();
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param param the request object
     */
    public createWorkloadWithHttpInfo(param: WorkloadsApiCreateWorkloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        return this.api.createWorkloadWithHttpInfo(param.workloadRequest,  options).toPromise();
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param param the request object
     */
    public createWorkload(param: WorkloadsApiCreateWorkloadRequest, options?: ConfigurationOptions): Promise<WorkloadResponse> {
        return this.api.createWorkload(param.workloadRequest,  options).toPromise();
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param param the request object
     */
    public deleteWorkloadWithHttpInfo(param: WorkloadsApiDeleteWorkloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<DeleteAsyncResponse>> {
        return this.api.deleteWorkloadWithHttpInfo(param.workloadId,  options).toPromise();
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param param the request object
     */
    public deleteWorkload(param: WorkloadsApiDeleteWorkloadRequest, options?: ConfigurationOptions): Promise<DeleteAsyncResponse> {
        return this.api.deleteWorkload(param.workloadId,  options).toPromise();
    }

    /**
     * List all Workloads owned by your account.
     * List Workloads
     * @param param the request object
     */
    public listWorkloadsWithHttpInfo(param: WorkloadsApiListWorkloadsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<PaginatedWorkloadList>> {
        return this.api.listWorkloadsWithHttpInfo(param.active, param.digitalCertificateId, param.fields, param.id, param.infrastructure, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.mapName, param.mtlsTrustedCaCertificateId, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * List all Workloads owned by your account.
     * List Workloads
     * @param param the request object
     */
    public listWorkloads(param: WorkloadsApiListWorkloadsRequest = {}, options?: ConfigurationOptions): Promise<PaginatedWorkloadList> {
        return this.api.listWorkloads(param.active, param.digitalCertificateId, param.fields, param.id, param.infrastructure, param.lastEditor, param.lastModifiedGte, param.lastModifiedLte, param.mapName, param.mtlsTrustedCaCertificateId, param.name, param.ordering, param.page, param.pageSize, param.search,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param param the request object
     */
    public partialUpdateWorkloadWithHttpInfo(param: WorkloadsApiPartialUpdateWorkloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        return this.api.partialUpdateWorkloadWithHttpInfo(param.workloadId, param.patchedWorkloadRequest,  options).toPromise();
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param param the request object
     */
    public partialUpdateWorkload(param: WorkloadsApiPartialUpdateWorkloadRequest, options?: ConfigurationOptions): Promise<WorkloadResponse> {
        return this.api.partialUpdateWorkload(param.workloadId, param.patchedWorkloadRequest,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param param the request object
     */
    public retrieveWorkloadWithHttpInfo(param: WorkloadsApiRetrieveWorkloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        return this.api.retrieveWorkloadWithHttpInfo(param.workloadId, param.fields,  options).toPromise();
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param param the request object
     */
    public retrieveWorkload(param: WorkloadsApiRetrieveWorkloadRequest, options?: ConfigurationOptions): Promise<WorkloadResponse> {
        return this.api.retrieveWorkload(param.workloadId, param.fields,  options).toPromise();
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param param the request object
     */
    public updateWorkloadWithHttpInfo(param: WorkloadsApiUpdateWorkloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadResponse>> {
        return this.api.updateWorkloadWithHttpInfo(param.workloadId, param.workloadRequest,  options).toPromise();
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param param the request object
     */
    public updateWorkload(param: WorkloadsApiUpdateWorkloadRequest, options?: ConfigurationOptions): Promise<WorkloadResponse> {
        return this.api.updateWorkload(param.workloadId, param.workloadRequest,  options).toPromise();
    }

}
