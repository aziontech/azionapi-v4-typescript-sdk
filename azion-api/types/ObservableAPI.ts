import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions, mergeConfiguration } from '../configuration'
import type { Middleware } from '../middleware';
import { Observable, of, from } from '../rxjsStub';
import {mergeMap, map} from  '../rxjsStub';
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

import { ApplicationsApiRequestFactory, ApplicationsApiResponseProcessor} from "../apis/ApplicationsApi";
export class ObservableApplicationsApi {
    private requestFactory: ApplicationsApiRequestFactory;
    private responseProcessor: ApplicationsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsApiRequestFactory,
        responseProcessor?: ApplicationsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsApiResponseProcessor();
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param applicationId A unique integer value identifying the application.
     * @param cloneApplicationRequest
     */
    public cloneApplicationWithHttpInfo(applicationId: number, cloneApplicationRequest: CloneApplicationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cloneApplication(applicationId, cloneApplicationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cloneApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Application by performing a deep copy of an existing Application, including its Cache Settings, Origins, Error Responses, Function Instances, and Rules Engine.
     * Clone an Application
     * @param applicationId A unique integer value identifying the application.
     * @param cloneApplicationRequest
     */
    public cloneApplication(applicationId: number, cloneApplicationRequest: CloneApplicationRequest, _options?: ConfigurationOptions): Observable<ApplicationResponse> {
        return this.cloneApplicationWithHttpInfo(applicationId, cloneApplicationRequest, _options).pipe(map((apiResponse: HttpInfo<ApplicationResponse>) => apiResponse.data));
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param applicationRequest
     */
    public createApplicationWithHttpInfo(applicationRequest: ApplicationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createApplication(applicationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Application in your account.
     * Create an Application
     * @param applicationRequest
     */
    public createApplication(applicationRequest: ApplicationRequest, _options?: ConfigurationOptions): Observable<ApplicationResponse> {
        return this.createApplicationWithHttpInfo(applicationRequest, _options).pipe(map((apiResponse: HttpInfo<ApplicationResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param applicationId A unique integer value identifying the application.
     */
    public deleteApplicationWithHttpInfo(applicationId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteApplication(applicationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Application in your account.
     * Delete an Application
     * @param applicationId A unique integer value identifying the application.
     */
    public deleteApplication(applicationId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteApplicationWithHttpInfo(applicationId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listApplicationsWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedApplicationList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listApplications(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listApplicationsWithHttpInfo(rsp)));
            }));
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
    public listApplications(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedApplicationList> {
        return this.listApplicationsWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedApplicationList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [patchedApplicationRequest]
     */
    public partialUpdateApplicationWithHttpInfo(applicationId: number, patchedApplicationRequest?: PatchedApplicationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateApplication(applicationId, patchedApplicationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Application without affecting other fields.
     * Partially update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [patchedApplicationRequest]
     */
    public partialUpdateApplication(applicationId: number, patchedApplicationRequest?: PatchedApplicationRequest, _options?: ConfigurationOptions): Observable<ApplicationResponse> {
        return this.partialUpdateApplicationWithHttpInfo(applicationId, patchedApplicationRequest, _options).pipe(map((apiResponse: HttpInfo<ApplicationResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationWithHttpInfo(applicationId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveApplication(applicationId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Application in your account.
     * Retrieve details of an Application
     * @param applicationId A unique integer value identifying the application.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplication(applicationId: number, fields?: string, _options?: ConfigurationOptions): Observable<ApplicationResponse> {
        return this.retrieveApplicationWithHttpInfo(applicationId, fields, _options).pipe(map((apiResponse: HttpInfo<ApplicationResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequest
     */
    public updateApplicationWithHttpInfo(applicationId: number, applicationRequest: ApplicationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplication(applicationId, applicationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Application. This replaces the entire Application with the new data provided.
     * Update an Application
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequest
     */
    public updateApplication(applicationId: number, applicationRequest: ApplicationRequest, _options?: ConfigurationOptions): Observable<ApplicationResponse> {
        return this.updateApplicationWithHttpInfo(applicationId, applicationRequest, _options).pipe(map((apiResponse: HttpInfo<ApplicationResponse>) => apiResponse.data));
    }

}

import { ApplicationsCacheSettingsApiRequestFactory, ApplicationsCacheSettingsApiResponseProcessor} from "../apis/ApplicationsCacheSettingsApi";
export class ObservableApplicationsCacheSettingsApi {
    private requestFactory: ApplicationsCacheSettingsApiRequestFactory;
    private responseProcessor: ApplicationsCacheSettingsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsCacheSettingsApiRequestFactory,
        responseProcessor?: ApplicationsCacheSettingsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsCacheSettingsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsCacheSettingsApiResponseProcessor();
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingRequest
     */
    public createCacheSettingWithHttpInfo(applicationId: number, cacheSettingRequest: CacheSettingRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CacheSettingResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCacheSetting(applicationId, cacheSettingRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCacheSettingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Cache Setting in your account.
     * Create an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingRequest
     */
    public createCacheSetting(applicationId: number, cacheSettingRequest: CacheSettingRequest, _options?: ConfigurationOptions): Observable<CacheSettingResponse> {
        return this.createCacheSettingWithHttpInfo(applicationId, cacheSettingRequest, _options).pipe(map((apiResponse: HttpInfo<CacheSettingResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     */
    public deleteCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteCacheSetting(applicationId, cacheSettingId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteCacheSettingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Cache Setting in your account.
     * Delete an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     */
    public deleteCacheSetting(applicationId: number, cacheSettingId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteCacheSettingWithHttpInfo(applicationId, cacheSettingId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listCacheSettingsWithHttpInfo(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedCacheSettingList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCacheSettings(applicationId, fields, id, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCacheSettingsWithHttpInfo(rsp)));
            }));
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
    public listCacheSettings(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedCacheSettingList> {
        return this.listCacheSettingsWithHttpInfo(applicationId, fields, id, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedCacheSettingList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [patchedCacheSettingRequest]
     */
    public partialUpdateCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, patchedCacheSettingRequest?: PatchedCacheSettingRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CacheSettingResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateCacheSetting(applicationId, cacheSettingId, patchedCacheSettingRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateCacheSettingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Cache Setting without affecting other fields.
     * Partially update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [patchedCacheSettingRequest]
     */
    public partialUpdateCacheSetting(applicationId: number, cacheSettingId: number, patchedCacheSettingRequest?: PatchedCacheSettingRequest, _options?: ConfigurationOptions): Observable<CacheSettingResponse> {
        return this.partialUpdateCacheSettingWithHttpInfo(applicationId, cacheSettingId, patchedCacheSettingRequest, _options).pipe(map((apiResponse: HttpInfo<CacheSettingResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CacheSettingResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveCacheSetting(applicationId, cacheSettingId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveCacheSettingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Cache Setting in your account.
     * Retrieve details of an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCacheSetting(applicationId: number, cacheSettingId: number, fields?: string, _options?: ConfigurationOptions): Observable<CacheSettingResponse> {
        return this.retrieveCacheSettingWithHttpInfo(applicationId, cacheSettingId, fields, _options).pipe(map((apiResponse: HttpInfo<CacheSettingResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param cacheSettingRequest
     */
    public updateCacheSettingWithHttpInfo(applicationId: number, cacheSettingId: number, cacheSettingRequest: CacheSettingRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CacheSettingResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCacheSetting(applicationId, cacheSettingId, cacheSettingRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCacheSettingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Cache Setting. This replaces the entire Cache Setting with the new data provided.
     * Update an Applications Cache Setting
     * @param applicationId A unique integer value identifying the application.
     * @param cacheSettingId A unique integer value identifying the cache setting.
     * @param cacheSettingRequest
     */
    public updateCacheSetting(applicationId: number, cacheSettingId: number, cacheSettingRequest: CacheSettingRequest, _options?: ConfigurationOptions): Observable<CacheSettingResponse> {
        return this.updateCacheSettingWithHttpInfo(applicationId, cacheSettingId, cacheSettingRequest, _options).pipe(map((apiResponse: HttpInfo<CacheSettingResponse>) => apiResponse.data));
    }

}

import { ApplicationsDeviceGroupsApiRequestFactory, ApplicationsDeviceGroupsApiResponseProcessor} from "../apis/ApplicationsDeviceGroupsApi";
export class ObservableApplicationsDeviceGroupsApi {
    private requestFactory: ApplicationsDeviceGroupsApiRequestFactory;
    private responseProcessor: ApplicationsDeviceGroupsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsDeviceGroupsApiRequestFactory,
        responseProcessor?: ApplicationsDeviceGroupsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsDeviceGroupsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsDeviceGroupsApiResponseProcessor();
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupRequest
     */
    public createDeviceGroupWithHttpInfo(applicationId: number, deviceGroupRequest: DeviceGroupRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DeviceGroupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createDeviceGroup(applicationId, deviceGroupRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createDeviceGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Device Group in your account.
     * Create an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupRequest
     */
    public createDeviceGroup(applicationId: number, deviceGroupRequest: DeviceGroupRequest, _options?: ConfigurationOptions): Observable<DeviceGroupResponse> {
        return this.createDeviceGroupWithHttpInfo(applicationId, deviceGroupRequest, _options).pipe(map((apiResponse: HttpInfo<DeviceGroupResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     */
    public deleteDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteDeviceGroup(applicationId, deviceGroupId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteDeviceGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Device Group in your account.
     * Delete an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     */
    public deleteDeviceGroup(applicationId: number, deviceGroupId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteDeviceGroupWithHttpInfo(applicationId, deviceGroupId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listDeviceGroupsWithHttpInfo(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, userAgent?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedDeviceGroupList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDeviceGroups(applicationId, fields, id, name, ordering, page, pageSize, search, userAgent, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDeviceGroupsWithHttpInfo(rsp)));
            }));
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
    public listDeviceGroups(applicationId: number, fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, userAgent?: string, _options?: ConfigurationOptions): Observable<PaginatedDeviceGroupList> {
        return this.listDeviceGroupsWithHttpInfo(applicationId, fields, id, name, ordering, page, pageSize, search, userAgent, _options).pipe(map((apiResponse: HttpInfo<PaginatedDeviceGroupList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [patchedDeviceGroupRequest]
     */
    public partialUpdateDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, patchedDeviceGroupRequest?: PatchedDeviceGroupRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DeviceGroupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateDeviceGroup(applicationId, deviceGroupId, patchedDeviceGroupRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateDeviceGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Device Group without affecting other fields.
     * Partially update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [patchedDeviceGroupRequest]
     */
    public partialUpdateDeviceGroup(applicationId: number, deviceGroupId: number, patchedDeviceGroupRequest?: PatchedDeviceGroupRequest, _options?: ConfigurationOptions): Observable<DeviceGroupResponse> {
        return this.partialUpdateDeviceGroupWithHttpInfo(applicationId, deviceGroupId, patchedDeviceGroupRequest, _options).pipe(map((apiResponse: HttpInfo<DeviceGroupResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<DeviceGroupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDeviceGroup(applicationId, deviceGroupId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDeviceGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Device Group in your account.
     * Retrieve details of a Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDeviceGroup(applicationId: number, deviceGroupId: number, fields?: string, _options?: ConfigurationOptions): Observable<DeviceGroupResponse> {
        return this.retrieveDeviceGroupWithHttpInfo(applicationId, deviceGroupId, fields, _options).pipe(map((apiResponse: HttpInfo<DeviceGroupResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param deviceGroupRequest
     */
    public updateDeviceGroupWithHttpInfo(applicationId: number, deviceGroupId: number, deviceGroupRequest: DeviceGroupRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DeviceGroupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateDeviceGroup(applicationId, deviceGroupId, deviceGroupRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateDeviceGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Device Group. This replaces the entire Device Group with the new data provided.
     * Update an Applications Device Group
     * @param applicationId A unique integer value identifying the application.
     * @param deviceGroupId A unique integer value identifying the device group.
     * @param deviceGroupRequest
     */
    public updateDeviceGroup(applicationId: number, deviceGroupId: number, deviceGroupRequest: DeviceGroupRequest, _options?: ConfigurationOptions): Observable<DeviceGroupResponse> {
        return this.updateDeviceGroupWithHttpInfo(applicationId, deviceGroupId, deviceGroupRequest, _options).pipe(map((apiResponse: HttpInfo<DeviceGroupResponse>) => apiResponse.data));
    }

}

import { ApplicationsFunctionApiRequestFactory, ApplicationsFunctionApiResponseProcessor} from "../apis/ApplicationsFunctionApi";
export class ObservableApplicationsFunctionApi {
    private requestFactory: ApplicationsFunctionApiRequestFactory;
    private responseProcessor: ApplicationsFunctionApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsFunctionApiRequestFactory,
        responseProcessor?: ApplicationsFunctionApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsFunctionApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsFunctionApiResponseProcessor();
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionInstanceRequest
     */
    public createApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createApplicationFunctionInstance(applicationId, functionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createApplicationFunctionInstanceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Function Instance for a specific Application in your account.
     * Create an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionInstanceRequest
     */
    public createApplicationFunctionInstance(applicationId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FunctionInstanceResponse> {
        return this.createApplicationFunctionInstanceWithHttpInfo(applicationId, functionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteApplicationFunctionInstance(applicationId, functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteApplicationFunctionInstanceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Application Function Instance in your account.
     * Delete an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteApplicationFunctionInstance(applicationId: number, functionId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listApplicationFunctionInstancesWithHttpInfo(applicationId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedFunctionInstanceList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listApplicationFunctionInstances(applicationId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listApplicationFunctionInstancesWithHttpInfo(rsp)));
            }));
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
    public listApplicationFunctionInstances(applicationId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedFunctionInstanceList> {
        return this.listApplicationFunctionInstancesWithHttpInfo(applicationId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedFunctionInstanceList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFunctionInstanceRequest]
     */
    public partialUpdateApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, patchedFunctionInstanceRequest?: PatchedFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateApplicationFunctionInstance(applicationId, functionId, patchedFunctionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateApplicationFunctionInstanceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Application Function Instance without affecting other fields.
     * Partially update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFunctionInstanceRequest]
     */
    public partialUpdateApplicationFunctionInstance(applicationId: number, functionId: number, patchedFunctionInstanceRequest?: PatchedFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FunctionInstanceResponse> {
        return this.partialUpdateApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, patchedFunctionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveApplicationFunctionInstance(applicationId, functionId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveApplicationFunctionInstanceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Application Function Instance in your account.
     * Retrieve details of an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationFunctionInstance(applicationId: number, functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<FunctionInstanceResponse> {
        return this.retrieveApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, fields, _options).pipe(map((apiResponse: HttpInfo<FunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param functionInstanceRequest
     */
    public updateApplicationFunctionInstanceWithHttpInfo(applicationId: number, functionId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplicationFunctionInstance(applicationId, functionId, functionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationFunctionInstanceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Application Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Application Function Instance
     * @param applicationId A unique integer value identifying the application.
     * @param functionId A unique integer value identifying the function instance.
     * @param functionInstanceRequest
     */
    public updateApplicationFunctionInstance(applicationId: number, functionId: number, functionInstanceRequest: FunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FunctionInstanceResponse> {
        return this.updateApplicationFunctionInstanceWithHttpInfo(applicationId, functionId, functionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionInstanceResponse>) => apiResponse.data));
    }

}

import { ApplicationsRequestRulesApiRequestFactory, ApplicationsRequestRulesApiResponseProcessor} from "../apis/ApplicationsRequestRulesApi";
export class ObservableApplicationsRequestRulesApi {
    private requestFactory: ApplicationsRequestRulesApiRequestFactory;
    private responseProcessor: ApplicationsRequestRulesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsRequestRulesApiRequestFactory,
        responseProcessor?: ApplicationsRequestRulesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsRequestRulesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsRequestRulesApiResponseProcessor();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestPhaseRuleRequest
     */
    public createApplicationRequestRuleWithHttpInfo(applicationId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<RequestPhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createApplicationRequestRule(applicationId, requestPhaseRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createApplicationRequestRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestPhaseRuleRequest
     */
    public createApplicationRequestRule(applicationId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: ConfigurationOptions): Observable<RequestPhaseRuleResponse> {
        return this.createApplicationRequestRuleWithHttpInfo(applicationId, requestPhaseRuleRequest, _options).pipe(map((apiResponse: HttpInfo<RequestPhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteApplicationRequestRule(applicationId, requestRuleId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteApplicationRequestRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteApplicationRequestRule(applicationId: number, requestRuleId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listApplicationRequestRulesWithHttpInfo(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedRequestPhaseRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listApplicationRequestRules(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listApplicationRequestRulesWithHttpInfo(rsp)));
            }));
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
    public listApplicationRequestRules(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedRequestPhaseRuleList> {
        return this.listApplicationRequestRulesWithHttpInfo(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedRequestPhaseRuleList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedRequestPhaseRule]
     */
    public partialUpdateApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, patchedRequestPhaseRule?: PatchedRequestPhaseRule, _options?: ConfigurationOptions): Observable<HttpInfo<RequestPhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateApplicationRequestRule(applicationId, requestRuleId, patchedRequestPhaseRule, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateApplicationRequestRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedRequestPhaseRule]
     */
    public partialUpdateApplicationRequestRule(applicationId: number, requestRuleId: number, patchedRequestPhaseRule?: PatchedRequestPhaseRule, _options?: ConfigurationOptions): Observable<RequestPhaseRuleResponse> {
        return this.partialUpdateApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, patchedRequestPhaseRule, _options).pipe(map((apiResponse: HttpInfo<RequestPhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ResponsePhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveApplicationRequestRule(applicationId, requestRuleId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveApplicationRequestRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationRequestRule(applicationId: number, requestRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<ResponsePhaseRuleResponse> {
        return this.retrieveApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, fields, _options).pipe(map((apiResponse: HttpInfo<ResponsePhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param requestPhaseRuleRequest
     */
    public updateApplicationRequestRuleWithHttpInfo(applicationId: number, requestRuleId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<RequestPhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplicationRequestRule(applicationId, requestRuleId, requestPhaseRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationRequestRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Request Rule
     * @param applicationId A unique integer value identifying the application.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param requestPhaseRuleRequest
     */
    public updateApplicationRequestRule(applicationId: number, requestRuleId: number, requestPhaseRuleRequest: RequestPhaseRuleRequest, _options?: ConfigurationOptions): Observable<RequestPhaseRuleResponse> {
        return this.updateApplicationRequestRuleWithHttpInfo(applicationId, requestRuleId, requestPhaseRuleRequest, _options).pipe(map((apiResponse: HttpInfo<RequestPhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequestPhaseRuleEngineOrder
     * @param [search] A search term.
     */
    public updateApplicationRequestRulesOrderWithHttpInfo(applicationId: number, applicationRequestPhaseRuleEngineOrder: ApplicationRequestPhaseRuleEngineOrder, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedRequestPhaseRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplicationRequestRulesOrder(applicationId, applicationRequestPhaseRuleEngineOrder, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationRequestRulesOrderWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Request Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationRequestPhaseRuleEngineOrder
     * @param [search] A search term.
     */
    public updateApplicationRequestRulesOrder(applicationId: number, applicationRequestPhaseRuleEngineOrder: ApplicationRequestPhaseRuleEngineOrder, search?: string, _options?: ConfigurationOptions): Observable<PaginatedRequestPhaseRuleList> {
        return this.updateApplicationRequestRulesOrderWithHttpInfo(applicationId, applicationRequestPhaseRuleEngineOrder, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedRequestPhaseRuleList>) => apiResponse.data));
    }

}

import { ApplicationsResponseRulesApiRequestFactory, ApplicationsResponseRulesApiResponseProcessor} from "../apis/ApplicationsResponseRulesApi";
export class ObservableApplicationsResponseRulesApi {
    private requestFactory: ApplicationsResponseRulesApiRequestFactory;
    private responseProcessor: ApplicationsResponseRulesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ApplicationsResponseRulesApiRequestFactory,
        responseProcessor?: ApplicationsResponseRulesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ApplicationsResponseRulesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ApplicationsResponseRulesApiResponseProcessor();
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responsePhaseRuleRequest
     */
    public createApplicationResponseRuleWithHttpInfo(applicationId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ResponsePhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createApplicationResponseRule(applicationId, responsePhaseRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createApplicationResponseRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Rule for a specific Application in your account.
     * Create an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responsePhaseRuleRequest
     */
    public createApplicationResponseRule(applicationId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<ResponsePhaseRuleResponse> {
        return this.createApplicationResponseRuleWithHttpInfo(applicationId, responsePhaseRuleRequest, _options).pipe(map((apiResponse: HttpInfo<ResponsePhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     */
    public deleteApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteApplicationResponseRule(applicationId, responseRuleId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteApplicationResponseRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     */
    public deleteApplicationResponseRule(applicationId: number, responseRuleId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listApplicationResponseRulesWithHttpInfo(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedResponsePhaseRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listApplicationResponseRules(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listApplicationResponseRulesWithHttpInfo(rsp)));
            }));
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
    public listApplicationResponseRules(applicationId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedResponsePhaseRuleList> {
        return this.listApplicationResponseRulesWithHttpInfo(applicationId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedResponsePhaseRuleList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [patchedResponsePhaseRuleRequest]
     */
    public partialUpdateApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, patchedResponsePhaseRuleRequest?: PatchedResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ResponsePhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateApplicationResponseRule(applicationId, responseRuleId, patchedResponsePhaseRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateApplicationResponseRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Application Rule  without affecting other fields.
     * Partially update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [patchedResponsePhaseRuleRequest]
     */
    public partialUpdateApplicationResponseRule(applicationId: number, responseRuleId: number, patchedResponsePhaseRuleRequest?: PatchedResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<ResponsePhaseRuleResponse> {
        return this.partialUpdateApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, patchedResponsePhaseRuleRequest, _options).pipe(map((apiResponse: HttpInfo<ResponsePhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ResponsePhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveApplicationResponseRule(applicationId, responseRuleId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveApplicationResponseRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveApplicationResponseRule(applicationId: number, responseRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<ResponsePhaseRuleResponse> {
        return this.retrieveApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, fields, _options).pipe(map((apiResponse: HttpInfo<ResponsePhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param responsePhaseRuleRequest
     */
    public updateApplicationResponseRuleWithHttpInfo(applicationId: number, responseRuleId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ResponsePhaseRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplicationResponseRule(applicationId, responseRuleId, responsePhaseRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationResponseRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Application Response Rule
     * @param applicationId A unique integer value identifying the application.
     * @param responseRuleId A unique integer value identifying the response rule.
     * @param responsePhaseRuleRequest
     */
    public updateApplicationResponseRule(applicationId: number, responseRuleId: number, responsePhaseRuleRequest: ResponsePhaseRuleRequest, _options?: ConfigurationOptions): Observable<ResponsePhaseRuleResponse> {
        return this.updateApplicationResponseRuleWithHttpInfo(applicationId, responseRuleId, responsePhaseRuleRequest, _options).pipe(map((apiResponse: HttpInfo<ResponsePhaseRuleResponse>) => apiResponse.data));
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationResponsePhaseRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public updateApplicationResponseRulesOrderWithHttpInfo(applicationId: number, applicationResponsePhaseRuleEngineOrderRequest: ApplicationResponsePhaseRuleEngineOrderRequest, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedResponsePhaseRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateApplicationResponseRulesOrder(applicationId, applicationResponsePhaseRuleEngineOrderRequest, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateApplicationResponseRulesOrderWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reorder all Rules for a specific Application owned by your account.
     * Ordering Application Response Rules
     * @param applicationId A unique integer value identifying the application.
     * @param applicationResponsePhaseRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public updateApplicationResponseRulesOrder(applicationId: number, applicationResponsePhaseRuleEngineOrderRequest: ApplicationResponsePhaseRuleEngineOrderRequest, search?: string, _options?: ConfigurationOptions): Observable<PaginatedResponsePhaseRuleList> {
        return this.updateApplicationResponseRulesOrderWithHttpInfo(applicationId, applicationResponsePhaseRuleEngineOrderRequest, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedResponsePhaseRuleList>) => apiResponse.data));
    }

}

import { AuthLoginApiRequestFactory, AuthLoginApiResponseProcessor} from "../apis/AuthLoginApi";
export class ObservableAuthLoginApi {
    private requestFactory: AuthLoginApiRequestFactory;
    private responseProcessor: AuthLoginApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthLoginApiRequestFactory,
        responseProcessor?: AuthLoginApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuthLoginApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuthLoginApiResponseProcessor();
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param loginRequest
     */
    public authUserLoginWithHttpInfo(loginRequest: LoginRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ResponseLogin>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.authUserLogin(loginRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.authUserLoginWithHttpInfo(rsp)));
            }));
    }

    /**
     * This endpoint performs user authentication and issues the user\'s JWT tokens. The response depends on whether multi-factor authentication (MFA) is enabled for the user:  - If the user does not have MFA enabled, the API returns a TokenPair object containing the access_token and refresh_token, allowing immediate authentication.  - If the user has MFA enabled, the response returns an MFAToken object. This temporary token must be used in the MFA verification endpoint to complete authentication. After successful verification of the second factor, the TokenPair is issued.
     * User Login – Generate JWT Tokens
     * @param loginRequest
     */
    public authUserLogin(loginRequest: LoginRequest, _options?: ConfigurationOptions): Observable<ResponseLogin> {
        return this.authUserLoginWithHttpInfo(loginRequest, _options).pipe(map((apiResponse: HttpInfo<ResponseLogin>) => apiResponse.data));
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param [email] Email address of the user
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public authUserLoginMethodWithHttpInfo(email?: string, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<UserLoginMethodResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.authUserLoginMethod(email, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.authUserLoginMethodWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the login type configured for the user. This indicates whether the user authenticates directly via Azion credentials (login) or via a federated Identity Provider (federated) linked to their account. This endpoint allows clients to determine whether to proceed with Azion\'s native login flow or redirect the user to the Identity Provider (IdP) for authentication.
     * Check User Authentication Method
     * @param [email] Email address of the user
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public authUserLoginMethod(email?: string, fields?: string, _options?: ConfigurationOptions): Observable<UserLoginMethodResponse> {
        return this.authUserLoginMethodWithHttpInfo(email, fields, _options).pipe(map((apiResponse: HttpInfo<UserLoginMethodResponse>) => apiResponse.data));
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param tOTPVerificationRequest
     */
    public totpVerifyWithHttpInfo(tOTPVerificationRequest: TOTPVerificationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<TokenPairResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.totpVerify(tOTPVerificationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.totpVerifyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieves JWT access and refresh tokens, via a POST request with jwt mfa token as auth + code.
     * Retrieve user JWT tokens by MFA auth
     * @param tOTPVerificationRequest
     */
    public totpVerify(tOTPVerificationRequest: TOTPVerificationRequest, _options?: ConfigurationOptions): Observable<TokenPairResponse> {
        return this.totpVerifyWithHttpInfo(tOTPVerificationRequest, _options).pipe(map((apiResponse: HttpInfo<TokenPairResponse>) => apiResponse.data));
    }

}

import { AuthMFATOTPDeviceApiRequestFactory, AuthMFATOTPDeviceApiResponseProcessor} from "../apis/AuthMFATOTPDeviceApi";
export class ObservableAuthMFATOTPDeviceApi {
    private requestFactory: AuthMFATOTPDeviceApiRequestFactory;
    private responseProcessor: AuthMFATOTPDeviceApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthMFATOTPDeviceApiRequestFactory,
        responseProcessor?: AuthMFATOTPDeviceApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuthMFATOTPDeviceApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuthMFATOTPDeviceApiResponseProcessor();
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param [body]
     */
    public createTotpDeviceWithHttpInfo(body?: any, _options?: ConfigurationOptions): Observable<HttpInfo<TOTPDeviceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createTotpDevice(body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createTotpDeviceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new TOTP device for your account.
     * Create a TOTP device
     * @param [body]
     */
    public createTotpDevice(body?: any, _options?: ConfigurationOptions): Observable<TOTPDeviceResponse> {
        return this.createTotpDeviceWithHttpInfo(body, _options).pipe(map((apiResponse: HttpInfo<TOTPDeviceResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param deviceId A unique integer value identifying the TOTP device.
     */
    public deleteTotpDeviceWithHttpInfo(deviceId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteTotpDevice(deviceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteTotpDeviceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific TOTP device from your account or descendant account.
     * Delete a TOTP device
     * @param deviceId A unique integer value identifying the TOTP device.
     */
    public deleteTotpDevice(deviceId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteTotpDeviceWithHttpInfo(deviceId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listTotpDevicesWithHttpInfo(confirmed?: boolean, email?: string, fields?: string, id?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedTOTPDeviceList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listTotpDevices(confirmed, email, fields, id, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listTotpDevicesWithHttpInfo(rsp)));
            }));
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
    public listTotpDevices(confirmed?: boolean, email?: string, fields?: string, id?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedTOTPDeviceList> {
        return this.listTotpDevicesWithHttpInfo(confirmed, email, fields, id, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedTOTPDeviceList>) => apiResponse.data));
    }

}

import { AuthRefreshAccessTokenApiRequestFactory, AuthRefreshAccessTokenApiResponseProcessor} from "../apis/AuthRefreshAccessTokenApi";
export class ObservableAuthRefreshAccessTokenApi {
    private requestFactory: AuthRefreshAccessTokenApiRequestFactory;
    private responseProcessor: AuthRefreshAccessTokenApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthRefreshAccessTokenApiRequestFactory,
        responseProcessor?: AuthRefreshAccessTokenApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuthRefreshAccessTokenApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuthRefreshAccessTokenApiResponseProcessor();
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param [tokenRequest]
     */
    public authUserRefreshTokenWithHttpInfo(tokenRequest?: TokenRequest, _options?: ConfigurationOptions): Observable<HttpInfo<TokenResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.authUserRefreshToken(tokenRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.authUserRefreshTokenWithHttpInfo(rsp)));
            }));
    }

    /**
     * Refresh JWT access token, via a POST request.
     * Refresh user JWT access token
     * @param [tokenRequest]
     */
    public authUserRefreshToken(tokenRequest?: TokenRequest, _options?: ConfigurationOptions): Observable<TokenResponse> {
        return this.authUserRefreshTokenWithHttpInfo(tokenRequest, _options).pipe(map((apiResponse: HttpInfo<TokenResponse>) => apiResponse.data));
    }

}

import { AuthRevokeApiRequestFactory, AuthRevokeApiResponseProcessor} from "../apis/AuthRevokeApi";
export class ObservableAuthRevokeApi {
    private requestFactory: AuthRevokeApiRequestFactory;
    private responseProcessor: AuthRevokeApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthRevokeApiRequestFactory,
        responseProcessor?: AuthRevokeApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuthRevokeApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuthRevokeApiResponseProcessor();
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param [body]
     */
    public authUserRevokeWithHttpInfo(body?: any, _options?: ConfigurationOptions): Observable<HttpInfo<StateExecutedResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.authUserRevoke(body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.authUserRevokeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Revoke refresh token via a POST request.
     * Revoke user JWT refresh token
     * @param [body]
     */
    public authUserRevoke(body?: any, _options?: ConfigurationOptions): Observable<StateExecutedResponse> {
        return this.authUserRevokeWithHttpInfo(body, _options).pipe(map((apiResponse: HttpInfo<StateExecutedResponse>) => apiResponse.data));
    }

}

import { ConnectorsApiRequestFactory, ConnectorsApiResponseProcessor} from "../apis/ConnectorsApi";
export class ObservableConnectorsApi {
    private requestFactory: ConnectorsApiRequestFactory;
    private responseProcessor: ConnectorsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ConnectorsApiRequestFactory,
        responseProcessor?: ConnectorsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ConnectorsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ConnectorsApiResponseProcessor();
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param [connectorRequest]
     */
    public createConnectorWithHttpInfo(connectorRequest?: ConnectorRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ConnectorResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createConnector(connectorRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createConnectorWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Connector in your account.
     * Create a Connector
     * @param [connectorRequest]
     */
    public createConnector(connectorRequest?: ConnectorRequest, _options?: ConfigurationOptions): Observable<ConnectorResponse> {
        return this.createConnectorWithHttpInfo(connectorRequest, _options).pipe(map((apiResponse: HttpInfo<ConnectorResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param connectorId A unique integer value identifying the connector.
     */
    public deleteConnectorWithHttpInfo(connectorId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteConnector(connectorId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteConnectorWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Connector in your account.
     * Delete a Connector
     * @param connectorId A unique integer value identifying the connector.
     */
    public deleteConnector(connectorId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteConnectorWithHttpInfo(connectorId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listConnectorsWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, typeIn?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedConnectorList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listConnectors(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, typeIn, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listConnectorsWithHttpInfo(rsp)));
            }));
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
    public listConnectors(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, typeIn?: string, _options?: ConfigurationOptions): Observable<PaginatedConnectorList> {
        return this.listConnectorsWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, typeIn, _options).pipe(map((apiResponse: HttpInfo<PaginatedConnectorList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [patchedConnectorRequest]
     */
    public partialUpdateConnectorWithHttpInfo(connectorId: number, patchedConnectorRequest?: PatchedConnectorRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ConnectorResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateConnector(connectorId, patchedConnectorRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateConnectorWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Connector without affecting other fields.
     * Partially update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [patchedConnectorRequest]
     */
    public partialUpdateConnector(connectorId: number, patchedConnectorRequest?: PatchedConnectorRequest, _options?: ConfigurationOptions): Observable<ConnectorResponse> {
        return this.partialUpdateConnectorWithHttpInfo(connectorId, patchedConnectorRequest, _options).pipe(map((apiResponse: HttpInfo<ConnectorResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveConnectorWithHttpInfo(connectorId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ConnectorResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveConnector(connectorId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveConnectorWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Connector in your account.
     * Retrieve details of a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveConnector(connectorId: number, fields?: string, _options?: ConfigurationOptions): Observable<ConnectorResponse> {
        return this.retrieveConnectorWithHttpInfo(connectorId, fields, _options).pipe(map((apiResponse: HttpInfo<ConnectorResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [connectorRequest]
     */
    public updateConnectorWithHttpInfo(connectorId: number, connectorRequest?: ConnectorRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ConnectorResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateConnector(connectorId, connectorRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateConnectorWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Connector. This replaces the entire Connector with the new data provided.
     * Update a Connector
     * @param connectorId A unique integer value identifying the connector.
     * @param [connectorRequest]
     */
    public updateConnector(connectorId: number, connectorRequest?: ConnectorRequest, _options?: ConfigurationOptions): Observable<ConnectorResponse> {
        return this.updateConnectorWithHttpInfo(connectorId, connectorRequest, _options).pipe(map((apiResponse: HttpInfo<ConnectorResponse>) => apiResponse.data));
    }

}

import { CustomPagesApiRequestFactory, CustomPagesApiResponseProcessor} from "../apis/CustomPagesApi";
export class ObservableCustomPagesApi {
    private requestFactory: CustomPagesApiRequestFactory;
    private responseProcessor: CustomPagesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: CustomPagesApiRequestFactory,
        responseProcessor?: CustomPagesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new CustomPagesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new CustomPagesApiResponseProcessor();
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param customPageRequest
     */
    public createCustomPageWithHttpInfo(customPageRequest: CustomPageRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CustomPageResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCustomPage(customPageRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCustomPageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Custom Page in your account.
     * Create a Custom Page
     * @param customPageRequest
     */
    public createCustomPage(customPageRequest: CustomPageRequest, _options?: ConfigurationOptions): Observable<CustomPageResponse> {
        return this.createCustomPageWithHttpInfo(customPageRequest, _options).pipe(map((apiResponse: HttpInfo<CustomPageResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     */
    public deleteCustomPageWithHttpInfo(customPageId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteCustomPage(customPageId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteCustomPageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Custom Page in your account.
     * Delete a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     */
    public deleteCustomPage(customPageId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteCustomPageWithHttpInfo(customPageId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listCustomPagesWithHttpInfo(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedCustomPageList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCustomPages(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCustomPagesWithHttpInfo(rsp)));
            }));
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
    public listCustomPages(active?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedCustomPageList> {
        return this.listCustomPagesWithHttpInfo(active, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedCustomPageList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [patchedCustomPageRequest]
     */
    public partialUpdateCustomPageWithHttpInfo(customPageId: number, patchedCustomPageRequest?: PatchedCustomPageRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CustomPageResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateCustomPage(customPageId, patchedCustomPageRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateCustomPageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Custom Page without affecting other fields.
     * Partially update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [patchedCustomPageRequest]
     */
    public partialUpdateCustomPage(customPageId: number, patchedCustomPageRequest?: PatchedCustomPageRequest, _options?: ConfigurationOptions): Observable<CustomPageResponse> {
        return this.partialUpdateCustomPageWithHttpInfo(customPageId, patchedCustomPageRequest, _options).pipe(map((apiResponse: HttpInfo<CustomPageResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCustomPageWithHttpInfo(customPageId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CustomPageResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveCustomPage(customPageId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveCustomPageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Custom Page in your account.
     * Retrieve details of a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCustomPage(customPageId: number, fields?: string, _options?: ConfigurationOptions): Observable<CustomPageResponse> {
        return this.retrieveCustomPageWithHttpInfo(customPageId, fields, _options).pipe(map((apiResponse: HttpInfo<CustomPageResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param customPageRequest
     */
    public updateCustomPageWithHttpInfo(customPageId: number, customPageRequest: CustomPageRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CustomPageResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCustomPage(customPageId, customPageRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCustomPageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Custom Page. This replaces the entire Custom Page with the new data provided.
     * Update a Custom Page
     * @param customPageId A unique integer value identifying the custom page.
     * @param customPageRequest
     */
    public updateCustomPage(customPageId: number, customPageRequest: CustomPageRequest, _options?: ConfigurationOptions): Observable<CustomPageResponse> {
        return this.updateCustomPageWithHttpInfo(customPageId, customPageRequest, _options).pipe(map((apiResponse: HttpInfo<CustomPageResponse>) => apiResponse.data));
    }

}

import { DataStreamDataSourcesApiRequestFactory, DataStreamDataSourcesApiResponseProcessor} from "../apis/DataStreamDataSourcesApi";
export class ObservableDataStreamDataSourcesApi {
    private requestFactory: DataStreamDataSourcesApiRequestFactory;
    private responseProcessor: DataStreamDataSourcesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamDataSourcesApiRequestFactory,
        responseProcessor?: DataStreamDataSourcesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DataStreamDataSourcesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DataStreamDataSourcesApiResponseProcessor();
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
    public listDataSourcesWithHttpInfo(active?: boolean, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, slug?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedDataSourceList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDataSources(active, fields, name, ordering, page, pageSize, search, slug, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDataSourcesWithHttpInfo(rsp)));
            }));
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
    public listDataSources(active?: boolean, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, slug?: string, _options?: ConfigurationOptions): Observable<PaginatedDataSourceList> {
        return this.listDataSourcesWithHttpInfo(active, fields, name, ordering, page, pageSize, search, slug, _options).pipe(map((apiResponse: HttpInfo<PaginatedDataSourceList>) => apiResponse.data));
    }

}

import { DataStreamStreamsApiRequestFactory, DataStreamStreamsApiResponseProcessor} from "../apis/DataStreamStreamsApi";
export class ObservableDataStreamStreamsApi {
    private requestFactory: DataStreamStreamsApiRequestFactory;
    private responseProcessor: DataStreamStreamsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamStreamsApiRequestFactory,
        responseProcessor?: DataStreamStreamsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DataStreamStreamsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DataStreamStreamsApiResponseProcessor();
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param dataStreamRequest
     */
    public createDataStreamWithHttpInfo(dataStreamRequest: DataStreamRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DataStreamResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createDataStream(dataStreamRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createDataStreamWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Data Stream in your account.
     * Create a Data Stream
     * @param dataStreamRequest
     */
    public createDataStream(dataStreamRequest: DataStreamRequest, _options?: ConfigurationOptions): Observable<DataStreamResponse> {
        return this.createDataStreamWithHttpInfo(dataStreamRequest, _options).pipe(map((apiResponse: HttpInfo<DataStreamResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     */
    public deleteDataStreamWithHttpInfo(streamId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteDataStream(streamId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteDataStreamWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Data Stream in your account.
     * Delete a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     */
    public deleteDataStream(streamId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteDataStreamWithHttpInfo(streamId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listDataStreamsWithHttpInfo(active?: boolean, createdGte?: Date, createdLte?: Date, dataSetId?: number, dataSource?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedDataStreamList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDataStreams(active, createdGte, createdLte, dataSetId, dataSource, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDataStreamsWithHttpInfo(rsp)));
            }));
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
    public listDataStreams(active?: boolean, createdGte?: Date, createdLte?: Date, dataSetId?: number, dataSource?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedDataStreamList> {
        return this.listDataStreamsWithHttpInfo(active, createdGte, createdLte, dataSetId, dataSource, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedDataStreamList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [patchedDataStreamRequest]
     */
    public partialUpdateDataStreamWithHttpInfo(streamId: number, patchedDataStreamRequest?: PatchedDataStreamRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DataStreamResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateDataStream(streamId, patchedDataStreamRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateDataStreamWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Data Stream.
     * Partially update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [patchedDataStreamRequest]
     */
    public partialUpdateDataStream(streamId: number, patchedDataStreamRequest?: PatchedDataStreamRequest, _options?: ConfigurationOptions): Observable<DataStreamResponse> {
        return this.partialUpdateDataStreamWithHttpInfo(streamId, patchedDataStreamRequest, _options).pipe(map((apiResponse: HttpInfo<DataStreamResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDataStreamWithHttpInfo(streamId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<DataStreamResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDataStream(streamId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDataStreamWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific Data Stream in your account.
     * Retrieve details of a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDataStream(streamId: number, fields?: string, _options?: ConfigurationOptions): Observable<DataStreamResponse> {
        return this.retrieveDataStreamWithHttpInfo(streamId, fields, _options).pipe(map((apiResponse: HttpInfo<DataStreamResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param dataStreamRequest
     */
    public updateDataStreamWithHttpInfo(streamId: number, dataStreamRequest: DataStreamRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DataStreamResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateDataStream(streamId, dataStreamRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateDataStreamWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Data Stream.
     * Update a Data Stream
     * @param streamId A unique integer value identifying the data stream.
     * @param dataStreamRequest
     */
    public updateDataStream(streamId: number, dataStreamRequest: DataStreamRequest, _options?: ConfigurationOptions): Observable<DataStreamResponse> {
        return this.updateDataStreamWithHttpInfo(streamId, dataStreamRequest, _options).pipe(map((apiResponse: HttpInfo<DataStreamResponse>) => apiResponse.data));
    }

}

import { DataStreamTemplatesApiRequestFactory, DataStreamTemplatesApiResponseProcessor} from "../apis/DataStreamTemplatesApi";
export class ObservableDataStreamTemplatesApi {
    private requestFactory: DataStreamTemplatesApiRequestFactory;
    private responseProcessor: DataStreamTemplatesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DataStreamTemplatesApiRequestFactory,
        responseProcessor?: DataStreamTemplatesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DataStreamTemplatesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DataStreamTemplatesApiResponseProcessor();
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param templateRequest
     */
    public createTemplateWithHttpInfo(templateRequest: TemplateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<TemplateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createTemplate(templateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createTemplateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new custom Template in your account.
     * Create a Template
     * @param templateRequest
     */
    public createTemplate(templateRequest: TemplateRequest, _options?: ConfigurationOptions): Observable<TemplateResponse> {
        return this.createTemplateWithHttpInfo(templateRequest, _options).pipe(map((apiResponse: HttpInfo<TemplateResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param templateId A unique integer value identifying the template.
     */
    public deleteTemplateWithHttpInfo(templateId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteTemplate(templateId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteTemplateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific custom Template in your account.
     * Delete a Template
     * @param templateId A unique integer value identifying the template.
     */
    public deleteTemplate(templateId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteTemplateWithHttpInfo(templateId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listTemplatesWithHttpInfo(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, custom?: boolean, dataSet?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedTemplateList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listTemplates(active, createdAtGte, createdAtLte, custom, dataSet, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listTemplatesWithHttpInfo(rsp)));
            }));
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
    public listTemplates(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, custom?: boolean, dataSet?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedTemplateList> {
        return this.listTemplatesWithHttpInfo(active, createdAtGte, createdAtLte, custom, dataSet, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedTemplateList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param templateId A unique integer value identifying the template.
     * @param [patchedTemplateRequest]
     */
    public partialUpdateTemplateWithHttpInfo(templateId: number, patchedTemplateRequest?: PatchedTemplateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<TemplateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateTemplate(templateId, patchedTemplateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateTemplateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing custom Template.
     * Partially update a Template
     * @param templateId A unique integer value identifying the template.
     * @param [patchedTemplateRequest]
     */
    public partialUpdateTemplate(templateId: number, patchedTemplateRequest?: PatchedTemplateRequest, _options?: ConfigurationOptions): Observable<TemplateResponse> {
        return this.partialUpdateTemplateWithHttpInfo(templateId, patchedTemplateRequest, _options).pipe(map((apiResponse: HttpInfo<TemplateResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param templateId A unique integer value identifying the template.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveTemplateWithHttpInfo(templateId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<TemplateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveTemplate(templateId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveTemplateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific Template in your account.
     * Retrieve details of a Template
     * @param templateId A unique integer value identifying the template.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveTemplate(templateId: number, fields?: string, _options?: ConfigurationOptions): Observable<TemplateResponse> {
        return this.retrieveTemplateWithHttpInfo(templateId, fields, _options).pipe(map((apiResponse: HttpInfo<TemplateResponse>) => apiResponse.data));
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param templateId A unique integer value identifying the template.
     * @param templateRequest
     */
    public updateTemplateWithHttpInfo(templateId: number, templateRequest: TemplateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<TemplateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateTemplate(templateId, templateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateTemplateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing custom Template.
     * Update a Template
     * @param templateId A unique integer value identifying the template.
     * @param templateRequest
     */
    public updateTemplate(templateId: number, templateRequest: TemplateRequest, _options?: ConfigurationOptions): Observable<TemplateResponse> {
        return this.updateTemplateWithHttpInfo(templateId, templateRequest, _options).pipe(map((apiResponse: HttpInfo<TemplateResponse>) => apiResponse.data));
    }

}

import { DigitalCertificatesCertificateRevocationListsApiRequestFactory, DigitalCertificatesCertificateRevocationListsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateRevocationListsApi";
export class ObservableDigitalCertificatesCertificateRevocationListsApi {
    private requestFactory: DigitalCertificatesCertificateRevocationListsApiRequestFactory;
    private responseProcessor: DigitalCertificatesCertificateRevocationListsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificateRevocationListsApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificateRevocationListsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DigitalCertificatesCertificateRevocationListsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DigitalCertificatesCertificateRevocationListsApiResponseProcessor();
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param certificateRevocationList
     */
    public createCertificateRevocationListWithHttpInfo(certificateRevocationList: CertificateRevocationList, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateRevocationListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCertificateRevocationList(certificateRevocationList, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCertificateRevocationListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new certificate revocation lists (CRL) for your account.
     * Create a certificate revocation lists (CRL)
     * @param certificateRevocationList
     */
    public createCertificateRevocationList(certificateRevocationList: CertificateRevocationList, _options?: ConfigurationOptions): Observable<CertificateRevocationListResponse> {
        return this.createCertificateRevocationListWithHttpInfo(certificateRevocationList, _options).pipe(map((apiResponse: HttpInfo<CertificateRevocationListResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param crlId The unique identifier of the certificate revocation list
     */
    public deleteCertificateRevocationListWithHttpInfo(crlId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteCertificateRevocationList(crlId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteCertificateRevocationListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific certificate revocation list in your account.
     * Delete a certificate revocation list
     * @param crlId The unique identifier of the certificate revocation list
     */
    public deleteCertificateRevocationList(crlId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteCertificateRevocationListWithHttpInfo(crlId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listCertificateRevocationListsWithHttpInfo(fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, lastUpdate?: Date, lastUpdateGte?: Date, lastUpdateLte?: Date, name?: string, nextUpdate?: Date, nextUpdateGte?: Date, nextUpdateLte?: Date, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedCertificateRevocationList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCertificateRevocationLists(fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, lastUpdate, lastUpdateGte, lastUpdateLte, name, nextUpdate, nextUpdateGte, nextUpdateLte, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCertificateRevocationListsWithHttpInfo(rsp)));
            }));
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
    public listCertificateRevocationLists(fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, lastUpdate?: Date, lastUpdateGte?: Date, lastUpdateLte?: Date, name?: string, nextUpdate?: Date, nextUpdateGte?: Date, nextUpdateLte?: Date, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedCertificateRevocationList> {
        return this.listCertificateRevocationListsWithHttpInfo(fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, lastUpdate, lastUpdateGte, lastUpdateLte, name, nextUpdate, nextUpdateGte, nextUpdateLte, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedCertificateRevocationList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [patchedCertificateRevocationList]
     */
    public partialUpdateCertificateRevocationListWithHttpInfo(crlId: number, patchedCertificateRevocationList?: PatchedCertificateRevocationList, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateRevocationListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateCertificateRevocationList(crlId, patchedCertificateRevocationList, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateCertificateRevocationListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing certificate revocation lists (CRL) without affecting other fields.
     * Partially update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [patchedCertificateRevocationList]
     */
    public partialUpdateCertificateRevocationList(crlId: number, patchedCertificateRevocationList?: PatchedCertificateRevocationList, _options?: ConfigurationOptions): Observable<CertificateRevocationListResponse> {
        return this.partialUpdateCertificateRevocationListWithHttpInfo(crlId, patchedCertificateRevocationList, _options).pipe(map((apiResponse: HttpInfo<CertificateRevocationListResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateRevocationListWithHttpInfo(crlId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateRevocationListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveCertificateRevocationList(crlId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveCertificateRevocationListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific certificate revocation lists (CRL) in your account.
     * Retrieve details from a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateRevocationList(crlId: number, fields?: string, _options?: ConfigurationOptions): Observable<CertificateRevocationListResponse> {
        return this.retrieveCertificateRevocationListWithHttpInfo(crlId, fields, _options).pipe(map((apiResponse: HttpInfo<CertificateRevocationListResponse>) => apiResponse.data));
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param certificateRevocationList
     */
    public updateCertificateRevocationListWithHttpInfo(crlId: number, certificateRevocationList: CertificateRevocationList, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateRevocationListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCertificateRevocationList(crlId, certificateRevocationList, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCertificateRevocationListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing certificate revocation lists (CRL).  This replaces the entire certificate with the new data provided.
     * Update a certificate revocation lists (CRL)
     * @param crlId The unique identifier of the certificate revocation list
     * @param certificateRevocationList
     */
    public updateCertificateRevocationList(crlId: number, certificateRevocationList: CertificateRevocationList, _options?: ConfigurationOptions): Observable<CertificateRevocationListResponse> {
        return this.updateCertificateRevocationListWithHttpInfo(crlId, certificateRevocationList, _options).pipe(map((apiResponse: HttpInfo<CertificateRevocationListResponse>) => apiResponse.data));
    }

}

import { DigitalCertificatesCertificateSigningRequestsApiRequestFactory, DigitalCertificatesCertificateSigningRequestsApiResponseProcessor} from "../apis/DigitalCertificatesCertificateSigningRequestsApi";
export class ObservableDigitalCertificatesCertificateSigningRequestsApi {
    private requestFactory: DigitalCertificatesCertificateSigningRequestsApiRequestFactory;
    private responseProcessor: DigitalCertificatesCertificateSigningRequestsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificateSigningRequestsApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificateSigningRequestsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DigitalCertificatesCertificateSigningRequestsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DigitalCertificatesCertificateSigningRequestsApiResponseProcessor();
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param certificateSigningRequest
     */
    public createCertificateSigningRequestWithHttpInfo(certificateSigningRequest: CertificateSigningRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCertificateSigningRequest(certificateSigningRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCertificateSigningRequestWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new certificate signing request (CSR) for your account.
     * Create a certificate signing request (CSR)
     * @param certificateSigningRequest
     */
    public createCertificateSigningRequest(certificateSigningRequest: CertificateSigningRequest, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.createCertificateSigningRequestWithHttpInfo(certificateSigningRequest, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

}

import { DigitalCertificatesCertificatesApiRequestFactory, DigitalCertificatesCertificatesApiResponseProcessor} from "../apis/DigitalCertificatesCertificatesApi";
export class ObservableDigitalCertificatesCertificatesApi {
    private requestFactory: DigitalCertificatesCertificatesApiRequestFactory;
    private responseProcessor: DigitalCertificatesCertificatesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesCertificatesApiRequestFactory,
        responseProcessor?: DigitalCertificatesCertificatesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DigitalCertificatesCertificatesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DigitalCertificatesCertificatesApiResponseProcessor();
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param certificate
     */
    public createCertificateWithHttpInfo(certificate: Certificate, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCertificate(certificate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new certificate for your account.
     * Create a certificate
     * @param certificate
     */
    public createCertificate(certificate: Certificate, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.createCertificateWithHttpInfo(certificate, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param certificateId The unique identifier of the certificate
     */
    public deleteCertificateWithHttpInfo(certificateId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteCertificate(certificateId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific certificate in your account.
     * Delete a certificate
     * @param certificateId The unique identifier of the certificate
     */
    public deleteCertificate(certificateId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteCertificateWithHttpInfo(certificateId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listCertificatesWithHttpInfo(certificateType?: string, fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, managed?: boolean, name?: string, ordering?: string, page?: number, pageSize?: number, renewedAt?: Date, renewedAtGte?: Date, renewedAtLte?: Date, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedCertificateList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCertificates(certificateType, fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, managed, name, ordering, page, pageSize, renewedAt, renewedAtGte, renewedAtLte, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCertificatesWithHttpInfo(rsp)));
            }));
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
    public listCertificates(certificateType?: string, fields?: string, id?: number, issuer?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, managed?: boolean, name?: string, ordering?: string, page?: number, pageSize?: number, renewedAt?: Date, renewedAtGte?: Date, renewedAtLte?: Date, search?: string, _options?: ConfigurationOptions): Observable<PaginatedCertificateList> {
        return this.listCertificatesWithHttpInfo(certificateType, fields, id, issuer, lastModified, lastModifiedGte, lastModifiedLte, managed, name, ordering, page, pageSize, renewedAt, renewedAtGte, renewedAtLte, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedCertificateList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [patchedCertificate]
     */
    public partialUpdateCertificateWithHttpInfo(certificateId: number, patchedCertificate?: PatchedCertificate, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateCertificate(certificateId, patchedCertificate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing certificate without affecting other fields.
     * Partially update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [patchedCertificate]
     */
    public partialUpdateCertificate(certificateId: number, patchedCertificate?: PatchedCertificate, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.partialUpdateCertificateWithHttpInfo(certificateId, patchedCertificate, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificateWithHttpInfo(certificateId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveCertificate(certificateId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific certificate in your account.
     * Retrieve details from a certificate
     * @param certificateId The unique identifier of the certificate
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveCertificate(certificateId: number, fields?: string, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.retrieveCertificateWithHttpInfo(certificateId, fields, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param certificate
     */
    public updateCertificateWithHttpInfo(certificateId: number, certificate: Certificate, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCertificate(certificateId, certificate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing certificate. This replaces the entire certificate with the new data provided.
     * Update a certificate
     * @param certificateId The unique identifier of the certificate
     * @param certificate
     */
    public updateCertificate(certificateId: number, certificate: Certificate, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.updateCertificateWithHttpInfo(certificateId, certificate, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

}

import { DigitalCertificatesRequestACertificateApiRequestFactory, DigitalCertificatesRequestACertificateApiResponseProcessor} from "../apis/DigitalCertificatesRequestACertificateApi";
export class ObservableDigitalCertificatesRequestACertificateApi {
    private requestFactory: DigitalCertificatesRequestACertificateApiRequestFactory;
    private responseProcessor: DigitalCertificatesRequestACertificateApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DigitalCertificatesRequestACertificateApiRequestFactory,
        responseProcessor?: DigitalCertificatesRequestACertificateApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DigitalCertificatesRequestACertificateApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DigitalCertificatesRequestACertificateApiResponseProcessor();
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param certificateRequest
     */
    public requestCertificateWithHttpInfo(certificateRequest: CertificateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CertificateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.requestCertificate(certificateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.requestCertificateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Request a new certificate for your account.
     * Request a certificate
     * @param certificateRequest
     */
    public requestCertificate(certificateRequest: CertificateRequest, _options?: ConfigurationOptions): Observable<CertificateResponse> {
        return this.requestCertificateWithHttpInfo(certificateRequest, _options).pipe(map((apiResponse: HttpInfo<CertificateResponse>) => apiResponse.data));
    }

}

import { EdgeDNSDNSSECApiRequestFactory, EdgeDNSDNSSECApiResponseProcessor} from "../apis/EdgeDNSDNSSECApi";
export class ObservableEdgeDNSDNSSECApi {
    private requestFactory: EdgeDNSDNSSECApiRequestFactory;
    private responseProcessor: EdgeDNSDNSSECApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSDNSSECApiRequestFactory,
        responseProcessor?: EdgeDNSDNSSECApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new EdgeDNSDNSSECApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new EdgeDNSDNSSECApiResponseProcessor();
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedDNSSECRequest]
     */
    public partialUpdateDnssecWithHttpInfo(zoneId: number, patchedDNSSECRequest?: PatchedDNSSECRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DNSSECResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateDnssec(zoneId, patchedDNSSECRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateDnssecWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing DNSSEC without affecting other fields.
     * Partially update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedDNSSECRequest]
     */
    public partialUpdateDnssec(zoneId: number, patchedDNSSECRequest?: PatchedDNSSECRequest, _options?: ConfigurationOptions): Observable<DNSSECResponse> {
        return this.partialUpdateDnssecWithHttpInfo(zoneId, patchedDNSSECRequest, _options).pipe(map((apiResponse: HttpInfo<DNSSECResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnssecWithHttpInfo(zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<DNSSECResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDnssec(zoneId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDnssecWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific DNSSEC from a DNS Zone in your account.
     * Retrieve details of a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnssec(zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<DNSSECResponse> {
        return this.retrieveDnssecWithHttpInfo(zoneId, fields, _options).pipe(map((apiResponse: HttpInfo<DNSSECResponse>) => apiResponse.data));
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param dNSSECRequest
     */
    public updateDnssecWithHttpInfo(zoneId: number, dNSSECRequest: DNSSECRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DNSSECResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateDnssec(zoneId, dNSSECRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateDnssecWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing a DNSSEC. This replaces the entire DNSSEC with the new data provided.
     * Update a DNSSEC
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param dNSSECRequest
     */
    public updateDnssec(zoneId: number, dNSSECRequest: DNSSECRequest, _options?: ConfigurationOptions): Observable<DNSSECResponse> {
        return this.updateDnssecWithHttpInfo(zoneId, dNSSECRequest, _options).pipe(map((apiResponse: HttpInfo<DNSSECResponse>) => apiResponse.data));
    }

}

import { EdgeDNSRecordsApiRequestFactory, EdgeDNSRecordsApiResponseProcessor} from "../apis/EdgeDNSRecordsApi";
export class ObservableEdgeDNSRecordsApi {
    private requestFactory: EdgeDNSRecordsApiRequestFactory;
    private responseProcessor: EdgeDNSRecordsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSRecordsApiRequestFactory,
        responseProcessor?: EdgeDNSRecordsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new EdgeDNSRecordsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new EdgeDNSRecordsApiResponseProcessor();
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public createDnsRecordWithHttpInfo(zoneId: number, recordRequest: RecordRequest, _options?: ConfigurationOptions): Observable<HttpInfo<RecordResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createDnsRecord(zoneId, recordRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createDnsRecordWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new DNS Record in a DNS Zone for your account.
     * Create a DNS Record
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public createDnsRecord(zoneId: number, recordRequest: RecordRequest, _options?: ConfigurationOptions): Observable<RecordResponse> {
        return this.createDnsRecordWithHttpInfo(zoneId, recordRequest, _options).pipe(map((apiResponse: HttpInfo<RecordResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsRecordWithHttpInfo(recordId: number, zoneId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteDnsRecord(recordId, zoneId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteDnsRecordWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific DNS Record from a DNS Zone in your account.
     * Delete a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsRecord(recordId: number, zoneId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteDnsRecordWithHttpInfo(recordId, zoneId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listDnsRecordsWithHttpInfo(zoneId: number, fields?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedRecordList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDnsRecords(zoneId, fields, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDnsRecordsWithHttpInfo(rsp)));
            }));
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
    public listDnsRecords(zoneId: number, fields?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedRecordList> {
        return this.listDnsRecordsWithHttpInfo(zoneId, fields, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedRecordList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedRecordRequest]
     */
    public partialUpdateDnsRecordWithHttpInfo(recordId: number, zoneId: number, patchedRecordRequest?: PatchedRecordRequest, _options?: ConfigurationOptions): Observable<HttpInfo<RecordResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateDnsRecord(recordId, zoneId, patchedRecordRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateDnsRecordWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing DNS Record without affecting other fields.
     * Partially update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedRecordRequest]
     */
    public partialUpdateDnsRecord(recordId: number, zoneId: number, patchedRecordRequest?: PatchedRecordRequest, _options?: ConfigurationOptions): Observable<RecordResponse> {
        return this.partialUpdateDnsRecordWithHttpInfo(recordId, zoneId, patchedRecordRequest, _options).pipe(map((apiResponse: HttpInfo<RecordResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsRecordWithHttpInfo(recordId: number, zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<RecordResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDnsRecord(recordId, zoneId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDnsRecordWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific DNS Record from a DNS Zone in your account.
     * Retrieve details of a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsRecord(recordId: number, zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<RecordResponse> {
        return this.retrieveDnsRecordWithHttpInfo(recordId, zoneId, fields, _options).pipe(map((apiResponse: HttpInfo<RecordResponse>) => apiResponse.data));
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public updateDnsRecordWithHttpInfo(recordId: number, zoneId: number, recordRequest: RecordRequest, _options?: ConfigurationOptions): Observable<HttpInfo<RecordResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateDnsRecord(recordId, zoneId, recordRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateDnsRecordWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing a DNS Record. This replaces the entire DNS Record with the new data provided.
     * Update a DNS Record
     * @param recordId A unique integer value identifying the DNS Record.
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param recordRequest
     */
    public updateDnsRecord(recordId: number, zoneId: number, recordRequest: RecordRequest, _options?: ConfigurationOptions): Observable<RecordResponse> {
        return this.updateDnsRecordWithHttpInfo(recordId, zoneId, recordRequest, _options).pipe(map((apiResponse: HttpInfo<RecordResponse>) => apiResponse.data));
    }

}

import { EdgeDNSZonesApiRequestFactory, EdgeDNSZonesApiResponseProcessor} from "../apis/EdgeDNSZonesApi";
export class ObservableEdgeDNSZonesApi {
    private requestFactory: EdgeDNSZonesApiRequestFactory;
    private responseProcessor: EdgeDNSZonesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: EdgeDNSZonesApiRequestFactory,
        responseProcessor?: EdgeDNSZonesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new EdgeDNSZonesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new EdgeDNSZonesApiResponseProcessor();
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param zoneRequest
     */
    public createDnsZoneWithHttpInfo(zoneRequest: ZoneRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ZoneResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createDnsZone(zoneRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createDnsZoneWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new DNS Zone for your account.
     * Create a DNS Zone
     * @param zoneRequest
     */
    public createDnsZone(zoneRequest: ZoneRequest, _options?: ConfigurationOptions): Observable<ZoneResponse> {
        return this.createDnsZoneWithHttpInfo(zoneRequest, _options).pipe(map((apiResponse: HttpInfo<ZoneResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsZoneWithHttpInfo(zoneId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteDnsZone(zoneId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteDnsZoneWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific DNS Zone in your account.
     * Delete a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     */
    public deleteDnsZone(zoneId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteDnsZoneWithHttpInfo(zoneId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listDnsZonesWithHttpInfo(active?: boolean, domain?: string, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedZoneList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDnsZones(active, domain, fields, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDnsZonesWithHttpInfo(rsp)));
            }));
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
    public listDnsZones(active?: boolean, domain?: string, fields?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedZoneList> {
        return this.listDnsZonesWithHttpInfo(active, domain, fields, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedZoneList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedUpdateZoneRequest]
     */
    public partialUpdateDnsZoneWithHttpInfo(zoneId: number, patchedUpdateZoneRequest?: PatchedUpdateZoneRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ZoneResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateDnsZone(zoneId, patchedUpdateZoneRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateDnsZoneWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing DNS Zone without affecting other fields.
     * Partially update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [patchedUpdateZoneRequest]
     */
    public partialUpdateDnsZone(zoneId: number, patchedUpdateZoneRequest?: PatchedUpdateZoneRequest, _options?: ConfigurationOptions): Observable<ZoneResponse> {
        return this.partialUpdateDnsZoneWithHttpInfo(zoneId, patchedUpdateZoneRequest, _options).pipe(map((apiResponse: HttpInfo<ZoneResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsZoneWithHttpInfo(zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ZoneResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDnsZone(zoneId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDnsZoneWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific DNS Zone in your account.
     * Retrieve details of a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDnsZone(zoneId: number, fields?: string, _options?: ConfigurationOptions): Observable<ZoneResponse> {
        return this.retrieveDnsZoneWithHttpInfo(zoneId, fields, _options).pipe(map((apiResponse: HttpInfo<ZoneResponse>) => apiResponse.data));
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param updateZoneRequest
     */
    public updateDnsZoneWithHttpInfo(zoneId: number, updateZoneRequest: UpdateZoneRequest, _options?: ConfigurationOptions): Observable<HttpInfo<ZoneResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateDnsZone(zoneId, updateZoneRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateDnsZoneWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing a DNS Zone. This replaces the entire DNS Zone with the new data provided.
     * Update a DNS Zone
     * @param zoneId A unique integer value identifying the DNS Zone.
     * @param updateZoneRequest
     */
    public updateDnsZone(zoneId: number, updateZoneRequest: UpdateZoneRequest, _options?: ConfigurationOptions): Observable<ZoneResponse> {
        return this.updateDnsZoneWithHttpInfo(zoneId, updateZoneRequest, _options).pipe(map((apiResponse: HttpInfo<ZoneResponse>) => apiResponse.data));
    }

}

import { FirewallsApiRequestFactory, FirewallsApiResponseProcessor} from "../apis/FirewallsApi";
export class ObservableFirewallsApi {
    private requestFactory: FirewallsApiRequestFactory;
    private responseProcessor: FirewallsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsApiRequestFactory,
        responseProcessor?: FirewallsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FirewallsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FirewallsApiResponseProcessor();
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param cloneFirewallRequest
     */
    public cloneFirewallWithHttpInfo(firewallId: number, cloneFirewallRequest: CloneFirewallRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cloneFirewall(firewallId, cloneFirewallRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cloneFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Firewall by performing a deep copy of an existing Firewall, including its Function Instances and Rules Engine.
     * Clone a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param cloneFirewallRequest
     */
    public cloneFirewall(firewallId: number, cloneFirewallRequest: CloneFirewallRequest, _options?: ConfigurationOptions): Observable<FirewallResponse> {
        return this.cloneFirewallWithHttpInfo(firewallId, cloneFirewallRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallResponse>) => apiResponse.data));
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param firewallRequest
     */
    public createFirewallWithHttpInfo(firewallRequest: FirewallRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFirewall(firewallRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Firewall for your account.
     * Create a Firewall
     * @param firewallRequest
     */
    public createFirewall(firewallRequest: FirewallRequest, _options?: ConfigurationOptions): Observable<FirewallResponse> {
        return this.createFirewallWithHttpInfo(firewallRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     */
    public deleteFirewallWithHttpInfo(firewallId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteFirewall(firewallId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Firewall in your account.
     * Delete a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     */
    public deleteFirewall(firewallId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteFirewallWithHttpInfo(firewallId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listFirewallsWithHttpInfo(active?: boolean, debug?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedFirewallList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFirewalls(active, debug, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFirewallsWithHttpInfo(rsp)));
            }));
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
    public listFirewalls(active?: boolean, debug?: boolean, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedFirewallList> {
        return this.listFirewallsWithHttpInfo(active, debug, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedFirewallList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [patchedFirewallRequest]
     */
    public partialUpdateFirewallWithHttpInfo(firewallId: number, patchedFirewallRequest?: PatchedFirewallRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateFirewall(firewallId, patchedFirewallRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Firewall without affecting other fields.
     * Partially update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [patchedFirewallRequest]
     */
    public partialUpdateFirewall(firewallId: number, patchedFirewallRequest?: PatchedFirewallRequest, _options?: ConfigurationOptions): Observable<FirewallResponse> {
        return this.partialUpdateFirewallWithHttpInfo(firewallId, patchedFirewallRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallWithHttpInfo(firewallId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveFirewall(firewallId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific Firewall in your account.
     * Retrieve details from a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewall(firewallId: number, fields?: string, _options?: ConfigurationOptions): Observable<FirewallResponse> {
        return this.retrieveFirewallWithHttpInfo(firewallId, fields, _options).pipe(map((apiResponse: HttpInfo<FirewallResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRequest
     */
    public updateFirewallWithHttpInfo(firewallId: number, firewallRequest: FirewallRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateFirewall(firewallId, firewallRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateFirewallWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Firewall. This replaces the entire Firewall with the new data provided.
     * Update a Firewall
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRequest
     */
    public updateFirewall(firewallId: number, firewallRequest: FirewallRequest, _options?: ConfigurationOptions): Observable<FirewallResponse> {
        return this.updateFirewallWithHttpInfo(firewallId, firewallRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallResponse>) => apiResponse.data));
    }

}

import { FirewallsFunctionApiRequestFactory, FirewallsFunctionApiResponseProcessor} from "../apis/FirewallsFunctionApi";
export class ObservableFirewallsFunctionApi {
    private requestFactory: FirewallsFunctionApiRequestFactory;
    private responseProcessor: FirewallsFunctionApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsFunctionApiRequestFactory,
        responseProcessor?: FirewallsFunctionApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FirewallsFunctionApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FirewallsFunctionApiResponseProcessor();
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallFunctionInstanceRequest
     */
    public createFirewallFunctionWithHttpInfo(firewallId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallFunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFirewallFunction(firewallId, firewallFunctionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFirewallFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Function Instance for a specific Firewall in your account.
     * Create an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallFunctionInstanceRequest
     */
    public createFirewallFunction(firewallId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FirewallFunctionInstanceResponse> {
        return this.createFirewallFunctionWithHttpInfo(firewallId, firewallFunctionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallFunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteFirewallFunction(firewallId, functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteFirewallFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Firewall Function Instance in your account.
     * Delete an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     */
    public deleteFirewallFunction(firewallId: number, functionId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteFirewallFunctionWithHttpInfo(firewallId, functionId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listFirewallFunctionWithHttpInfo(firewallId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedFirewallFunctionInstanceList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFirewallFunction(firewallId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFirewallFunctionWithHttpInfo(rsp)));
            }));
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
    public listFirewallFunction(firewallId: number, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedFirewallFunctionInstanceList> {
        return this.listFirewallFunctionWithHttpInfo(firewallId, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedFirewallFunctionInstanceList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFirewallFunctionInstanceRequest]
     */
    public partialUpdateFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, patchedFirewallFunctionInstanceRequest?: PatchedFirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallFunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateFirewallFunction(firewallId, functionId, patchedFirewallFunctionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateFirewallFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Firewall Function Instance without affecting other fields.
     * Partially update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [patchedFirewallFunctionInstanceRequest]
     */
    public partialUpdateFirewallFunction(firewallId: number, functionId: number, patchedFirewallFunctionInstanceRequest?: PatchedFirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FirewallFunctionInstanceResponse> {
        return this.partialUpdateFirewallFunctionWithHttpInfo(firewallId, functionId, patchedFirewallFunctionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallFunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallFunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveFirewallFunction(firewallId, functionId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveFirewallFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Firewall Function Instance in your account.
     * Retrieve details of an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallFunction(firewallId: number, functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<FirewallFunctionInstanceResponse> {
        return this.retrieveFirewallFunctionWithHttpInfo(firewallId, functionId, fields, _options).pipe(map((apiResponse: HttpInfo<FirewallFunctionInstanceResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param firewallFunctionInstanceRequest
     */
    public updateFirewallFunctionWithHttpInfo(firewallId: number, functionId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallFunctionInstanceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateFirewallFunction(firewallId, functionId, firewallFunctionInstanceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateFirewallFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Firewall Function Instance. This replaces the entire Function Instance with the new data provided.
     * Update an Firewall Function
     * @param firewallId A unique integer value identifying the firewall.
     * @param functionId A unique integer value identifying the function instance.
     * @param firewallFunctionInstanceRequest
     */
    public updateFirewallFunction(firewallId: number, functionId: number, firewallFunctionInstanceRequest: FirewallFunctionInstanceRequest, _options?: ConfigurationOptions): Observable<FirewallFunctionInstanceResponse> {
        return this.updateFirewallFunctionWithHttpInfo(firewallId, functionId, firewallFunctionInstanceRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallFunctionInstanceResponse>) => apiResponse.data));
    }

}

import { FirewallsRulesEngineApiRequestFactory, FirewallsRulesEngineApiResponseProcessor} from "../apis/FirewallsRulesEngineApi";
export class ObservableFirewallsRulesEngineApi {
    private requestFactory: FirewallsRulesEngineApiRequestFactory;
    private responseProcessor: FirewallsRulesEngineApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FirewallsRulesEngineApiRequestFactory,
        responseProcessor?: FirewallsRulesEngineApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FirewallsRulesEngineApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FirewallsRulesEngineApiResponseProcessor();
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleRequest
     */
    public createFirewallRuleWithHttpInfo(firewallId: number, firewallRuleRequest: FirewallRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFirewallRule(firewallId, firewallRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFirewallRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Rule for a specific Firewall in your account.
     * Create an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleRequest
     */
    public createFirewallRule(firewallId: number, firewallRuleRequest: FirewallRuleRequest, _options?: ConfigurationOptions): Observable<FirewallRuleResponse> {
        return this.createFirewallRuleWithHttpInfo(firewallId, firewallRuleRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallRuleResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteFirewallRule(firewallId, requestRuleId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteFirewallRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Rule in your account.
     * Delete an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     */
    public deleteFirewallRule(firewallId: number, requestRuleId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteFirewallRuleWithHttpInfo(firewallId, requestRuleId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listFirewallRulesWithHttpInfo(firewallId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedFirewallRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFirewallRules(firewallId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFirewallRulesWithHttpInfo(rsp)));
            }));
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
    public listFirewallRules(firewallId: number, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, orderGte?: number, orderLte?: number, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedFirewallRuleList> {
        return this.listFirewallRulesWithHttpInfo(firewallId, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, name, orderGte, orderLte, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedFirewallRuleList>) => apiResponse.data));
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public orderFirewallRulesWithHttpInfo(firewallId: number, firewallRuleEngineOrderRequest: FirewallRuleEngineOrderRequest, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedFirewallRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.orderFirewallRules(firewallId, firewallRuleEngineOrderRequest, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.orderFirewallRulesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reorder all Rules for a specific Firewall owned by your account.
     * Ordering Firewall Rules
     * @param firewallId A unique integer value identifying the firewall.
     * @param firewallRuleEngineOrderRequest
     * @param [search] A search term.
     */
    public orderFirewallRules(firewallId: number, firewallRuleEngineOrderRequest: FirewallRuleEngineOrderRequest, search?: string, _options?: ConfigurationOptions): Observable<PaginatedFirewallRuleList> {
        return this.orderFirewallRulesWithHttpInfo(firewallId, firewallRuleEngineOrderRequest, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedFirewallRuleList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedFirewallRuleRequest]
     */
    public partialUpdateFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, patchedFirewallRuleRequest?: PatchedFirewallRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateFirewallRule(firewallId, requestRuleId, patchedFirewallRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateFirewallRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Firewall Rule without affecting other fields.
     * Partially update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [patchedFirewallRuleRequest]
     */
    public partialUpdateFirewallRule(firewallId: number, requestRuleId: number, patchedFirewallRuleRequest?: PatchedFirewallRuleRequest, _options?: ConfigurationOptions): Observable<FirewallRuleResponse> {
        return this.partialUpdateFirewallRuleWithHttpInfo(firewallId, requestRuleId, patchedFirewallRuleRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallRuleResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveFirewallRule(firewallId, requestRuleId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveFirewallRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Rule in your account.
     * Retrieve details of an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFirewallRule(firewallId: number, requestRuleId: number, fields?: string, _options?: ConfigurationOptions): Observable<FirewallRuleResponse> {
        return this.retrieveFirewallRuleWithHttpInfo(firewallId, requestRuleId, fields, _options).pipe(map((apiResponse: HttpInfo<FirewallRuleResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param firewallRuleRequest
     */
    public updateFirewallRuleWithHttpInfo(firewallId: number, requestRuleId: number, firewallRuleRequest: FirewallRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FirewallRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateFirewallRule(firewallId, requestRuleId, firewallRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateFirewallRuleWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Rule. This replaces the entire Rule with the new data provided.
     * Update an Firewall Rule
     * @param firewallId A unique integer value identifying the firewall.
     * @param requestRuleId A unique integer value identifying the request rule.
     * @param firewallRuleRequest
     */
    public updateFirewallRule(firewallId: number, requestRuleId: number, firewallRuleRequest: FirewallRuleRequest, _options?: ConfigurationOptions): Observable<FirewallRuleResponse> {
        return this.updateFirewallRuleWithHttpInfo(firewallId, requestRuleId, firewallRuleRequest, _options).pipe(map((apiResponse: HttpInfo<FirewallRuleResponse>) => apiResponse.data));
    }

}

import { FunctionsApiRequestFactory, FunctionsApiResponseProcessor} from "../apis/FunctionsApi";
export class ObservableFunctionsApi {
    private requestFactory: FunctionsApiRequestFactory;
    private responseProcessor: FunctionsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionsApiRequestFactory,
        responseProcessor?: FunctionsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FunctionsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FunctionsApiResponseProcessor();
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param functionsRequest
     */
    public createFunctionWithHttpInfo(functionsRequest: FunctionsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFunction(functionsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Function in your account.
     * Create an Function
     * @param functionsRequest
     */
    public createFunction(functionsRequest: FunctionsRequest, _options?: ConfigurationOptions): Observable<FunctionResponse> {
        return this.createFunctionWithHttpInfo(functionsRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param functionId A unique integer value identifying the function.
     */
    public deleteFunctionWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteFunction(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Function in your account.
     * Delete an Function
     * @param functionId A unique integer value identifying the function.
     */
    public deleteFunction(functionId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteFunctionWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listFunctionsWithHttpInfo(active?: boolean, fields?: string, id?: number, languageIn?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, runtimeEnvironmentIn?: string, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedEdgeFunctionList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFunctions(active, fields, id, languageIn, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, runtimeEnvironmentIn, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFunctionsWithHttpInfo(rsp)));
            }));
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
    public listFunctions(active?: boolean, fields?: string, id?: number, languageIn?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, runtimeEnvironmentIn?: string, search?: string, _options?: ConfigurationOptions): Observable<PaginatedEdgeFunctionList> {
        return this.listFunctionsWithHttpInfo(active, fields, id, languageIn, lastEditor, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, runtimeEnvironmentIn, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedEdgeFunctionList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param functionId A unique integer value identifying the function.
     * @param [patchedFunctionsRequest]
     */
    public partialUpdateFunctionWithHttpInfo(functionId: number, patchedFunctionsRequest?: PatchedFunctionsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateFunction(functionId, patchedFunctionsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Function without affecting other fields.
     * Partially update an Function
     * @param functionId A unique integer value identifying the function.
     * @param [patchedFunctionsRequest]
     */
    public partialUpdateFunction(functionId: number, patchedFunctionsRequest?: PatchedFunctionsRequest, _options?: ConfigurationOptions): Observable<FunctionResponse> {
        return this.partialUpdateFunctionWithHttpInfo(functionId, patchedFunctionsRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param functionId A unique integer value identifying the function.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFunctionWithHttpInfo(functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveFunction(functionId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Function in your account.
     * Retrieve details of an Function
     * @param functionId A unique integer value identifying the function.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveFunction(functionId: number, fields?: string, _options?: ConfigurationOptions): Observable<FunctionResponse> {
        return this.retrieveFunctionWithHttpInfo(functionId, fields, _options).pipe(map((apiResponse: HttpInfo<FunctionResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param functionId A unique integer value identifying the function.
     * @param functionsRequest
     */
    public updateFunctionWithHttpInfo(functionId: number, functionsRequest: FunctionsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateFunction(functionId, functionsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Function. This replaces the entire Function with the new data provided.
     * Update an Function
     * @param functionId A unique integer value identifying the function.
     * @param functionsRequest
     */
    public updateFunction(functionId: number, functionsRequest: FunctionsRequest, _options?: ConfigurationOptions): Observable<FunctionResponse> {
        return this.updateFunctionWithHttpInfo(functionId, functionsRequest, _options).pipe(map((apiResponse: HttpInfo<FunctionResponse>) => apiResponse.data));
    }

}

import { NetworkListsApiRequestFactory, NetworkListsApiResponseProcessor} from "../apis/NetworkListsApi";
export class ObservableNetworkListsApi {
    private requestFactory: NetworkListsApiRequestFactory;
    private responseProcessor: NetworkListsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: NetworkListsApiRequestFactory,
        responseProcessor?: NetworkListsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new NetworkListsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new NetworkListsApiResponseProcessor();
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param networkListRequest
     */
    public createNetworkListWithHttpInfo(networkListRequest: NetworkListRequest, _options?: ConfigurationOptions): Observable<HttpInfo<NetworkListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createNetworkList(networkListRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createNetworkListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Network List in your account.
     * Create a Network List
     * @param networkListRequest
     */
    public createNetworkList(networkListRequest: NetworkListRequest, _options?: ConfigurationOptions): Observable<NetworkListResponse> {
        return this.createNetworkListWithHttpInfo(networkListRequest, _options).pipe(map((apiResponse: HttpInfo<NetworkListResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param networkListId A unique integer value identifying the network list.
     */
    public deleteNetworkListWithHttpInfo(networkListId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteNetworkList(networkListId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteNetworkListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Network List in your account.
     * Delete a Network List
     * @param networkListId A unique integer value identifying the network list.
     */
    public deleteNetworkList(networkListId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteNetworkListWithHttpInfo(networkListId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listNetworkListsWithHttpInfo(fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, listTypeIn?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedNetworkListSummaryList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listNetworkLists(fields, id, lastEditor, lastModifiedGte, lastModifiedLte, listTypeIn, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listNetworkListsWithHttpInfo(rsp)));
            }));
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
    public listNetworkLists(fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, listTypeIn?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedNetworkListSummaryList> {
        return this.listNetworkListsWithHttpInfo(fields, id, lastEditor, lastModifiedGte, lastModifiedLte, listTypeIn, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedNetworkListSummaryList>) => apiResponse.data));
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public listOriginShieldIpsWithHttpInfo(fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<NetworkListOriginShieldIPsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOriginShieldIps(fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOriginShieldIpsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all IP addresses of the Azion Origin Shield Network List.
     * List Origin Shield IPs
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public listOriginShieldIps(fields?: string, _options?: ConfigurationOptions): Observable<NetworkListOriginShieldIPsResponse> {
        return this.listOriginShieldIpsWithHttpInfo(fields, _options).pipe(map((apiResponse: HttpInfo<NetworkListOriginShieldIPsResponse>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [patchedNetworkListRequest]
     */
    public partialUpdateNetworkListWithHttpInfo(networkListId: number, patchedNetworkListRequest?: PatchedNetworkListRequest, _options?: ConfigurationOptions): Observable<HttpInfo<NetworkListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateNetworkList(networkListId, patchedNetworkListRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateNetworkListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Network List without affecting other fields.
     * Partially update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [patchedNetworkListRequest]
     */
    public partialUpdateNetworkList(networkListId: number, patchedNetworkListRequest?: PatchedNetworkListRequest, _options?: ConfigurationOptions): Observable<NetworkListResponse> {
        return this.partialUpdateNetworkListWithHttpInfo(networkListId, patchedNetworkListRequest, _options).pipe(map((apiResponse: HttpInfo<NetworkListResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ipv4] Filter by IPv4. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * @param [ipv6] Filter by IPv6. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     */
    public retrieveNetworkListWithHttpInfo(networkListId: number, fields?: string, ipv4?: boolean, ipv6?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<NetworkListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveNetworkList(networkListId, fields, ipv4, ipv6, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveNetworkListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Network List in your account.
     * Retrieve details of a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     * @param [ipv4] Filter by IPv4. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     * @param [ipv6] Filter by IPv6. Only applicable for network lists of type \&#39;ip_cidr\&#39;.
     */
    public retrieveNetworkList(networkListId: number, fields?: string, ipv4?: boolean, ipv6?: boolean, _options?: ConfigurationOptions): Observable<NetworkListResponse> {
        return this.retrieveNetworkListWithHttpInfo(networkListId, fields, ipv4, ipv6, _options).pipe(map((apiResponse: HttpInfo<NetworkListResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param networkListRequest
     */
    public updateNetworkListWithHttpInfo(networkListId: number, networkListRequest: NetworkListRequest, _options?: ConfigurationOptions): Observable<HttpInfo<NetworkListResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateNetworkList(networkListId, networkListRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateNetworkListWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Network List. This replaces the entire Network List with the new data provided.
     * Update a Network List
     * @param networkListId A unique integer value identifying the network list.
     * @param networkListRequest
     */
    public updateNetworkList(networkListId: number, networkListRequest: NetworkListRequest, _options?: ConfigurationOptions): Observable<NetworkListResponse> {
        return this.updateNetworkListWithHttpInfo(networkListId, networkListRequest, _options).pipe(map((apiResponse: HttpInfo<NetworkListResponse>) => apiResponse.data));
    }

}

import { PurgeApiRequestFactory, PurgeApiResponseProcessor} from "../apis/PurgeApi";
export class ObservablePurgeApi {
    private requestFactory: PurgeApiRequestFactory;
    private responseProcessor: PurgeApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: PurgeApiRequestFactory,
        responseProcessor?: PurgeApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new PurgeApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new PurgeApiResponseProcessor();
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param purgeType type of purge: URL, Wildcard or Cachekey
     * @param purgeRequest
     */
    public createPurgeRequestWithHttpInfo(purgeType: 'cachekey' | 'url' | 'wildcard', purgeRequest: PurgeRequest, _options?: ConfigurationOptions): Observable<HttpInfo<PurgeResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createPurgeRequest(purgeType, purgeRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createPurgeRequestWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Purge Request in your account.
     * Create a Purge Request
     * @param purgeType type of purge: URL, Wildcard or Cachekey
     * @param purgeRequest
     */
    public createPurgeRequest(purgeType: 'cachekey' | 'url' | 'wildcard', purgeRequest: PurgeRequest, _options?: ConfigurationOptions): Observable<PurgeResponse> {
        return this.createPurgeRequestWithHttpInfo(purgeType, purgeRequest, _options).pipe(map((apiResponse: HttpInfo<PurgeResponse>) => apiResponse.data));
    }

}

import { SQLDatabaseApiRequestFactory, SQLDatabaseApiResponseProcessor} from "../apis/SQLDatabaseApi";
export class ObservableSQLDatabaseApi {
    private requestFactory: SQLDatabaseApiRequestFactory;
    private responseProcessor: SQLDatabaseApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: SQLDatabaseApiRequestFactory,
        responseProcessor?: SQLDatabaseApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new SQLDatabaseApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new SQLDatabaseApiResponseProcessor();
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param databaseRequest
     */
    public createDatabaseWithHttpInfo(databaseRequest: DatabaseRequest, _options?: ConfigurationOptions): Observable<HttpInfo<DatabaseDetailResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createDatabase(databaseRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createDatabaseWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new database for your account.
     * Create a database
     * @param databaseRequest
     */
    public createDatabase(databaseRequest: DatabaseRequest, _options?: ConfigurationOptions): Observable<DatabaseDetailResponse> {
        return this.createDatabaseWithHttpInfo(databaseRequest, _options).pipe(map((apiResponse: HttpInfo<DatabaseDetailResponse>) => apiResponse.data));
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param databaseId A unique integer value identifying this database.
     */
    public deleteDatabaseWithHttpInfo(databaseId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteDatabase(databaseId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteDatabaseWithHttpInfo(rsp)));
            }));
    }

    /**
     * Schedule the deletion of a specific database in your account.
     * Delete a database
     * @param databaseId A unique integer value identifying this database.
     */
    public deleteDatabase(databaseId: number, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteDatabaseWithHttpInfo(databaseId, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param databaseId A unique integer value identifying this database.
     * @param sQLStatementsRequest
     */
    public executeQueryWithHttpInfo(databaseId: number, sQLStatementsRequest: SQLStatementsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<SQLResultResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.executeQuery(databaseId, sQLStatementsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.executeQueryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Execute a query into a database for your account.
     * Execute a query into a database
     * @param databaseId A unique integer value identifying this database.
     * @param sQLStatementsRequest
     */
    public executeQuery(databaseId: number, sQLStatementsRequest: SQLStatementsRequest, _options?: ConfigurationOptions): Observable<SQLResultResponse> {
        return this.executeQueryWithHttpInfo(databaseId, sQLStatementsRequest, _options).pipe(map((apiResponse: HttpInfo<SQLResultResponse>) => apiResponse.data));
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
    public listDatabasesWithHttpInfo(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, fields?: string, id?: number, lastEditor?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, updatedAtGte?: Date, updatedAtLte?: Date, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedDatabaseDetailList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDatabases(active, createdAtGte, createdAtLte, fields, id, lastEditor, name, ordering, page, pageSize, search, status, updatedAtGte, updatedAtLte, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDatabasesWithHttpInfo(rsp)));
            }));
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
    public listDatabases(active?: boolean, createdAtGte?: Date, createdAtLte?: Date, fields?: string, id?: number, lastEditor?: string, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, updatedAtGte?: Date, updatedAtLte?: Date, _options?: ConfigurationOptions): Observable<PaginatedDatabaseDetailList> {
        return this.listDatabasesWithHttpInfo(active, createdAtGte, createdAtLte, fields, id, lastEditor, name, ordering, page, pageSize, search, status, updatedAtGte, updatedAtLte, _options).pipe(map((apiResponse: HttpInfo<PaginatedDatabaseDetailList>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param databaseId A unique integer value identifying this database.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDatabaseWithHttpInfo(databaseId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<DatabaseDetailResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveDatabase(databaseId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveDatabaseWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific database in your account.
     * Retrieve details from a database
     * @param databaseId A unique integer value identifying this database.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveDatabase(databaseId: number, fields?: string, _options?: ConfigurationOptions): Observable<DatabaseDetailResponse> {
        return this.retrieveDatabaseWithHttpInfo(databaseId, fields, _options).pipe(map((apiResponse: HttpInfo<DatabaseDetailResponse>) => apiResponse.data));
    }

}

import { StorageBucketsApiRequestFactory, StorageBucketsApiResponseProcessor} from "../apis/StorageBucketsApi";
export class ObservableStorageBucketsApi {
    private requestFactory: StorageBucketsApiRequestFactory;
    private responseProcessor: StorageBucketsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: StorageBucketsApiRequestFactory,
        responseProcessor?: StorageBucketsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new StorageBucketsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new StorageBucketsApiResponseProcessor();
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param bucketCreateRequest
     */
    public createBucketWithHttpInfo(bucketCreateRequest: BucketCreateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BucketCreateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createBucket(bucketCreateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createBucketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new bucket.
     * Create a new bucket
     * @param bucketCreateRequest
     */
    public createBucket(bucketCreateRequest: BucketCreateRequest, _options?: ConfigurationOptions): Observable<BucketCreateResponse> {
        return this.createBucketWithHttpInfo(bucketCreateRequest, _options).pipe(map((apiResponse: HttpInfo<BucketCreateResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param bucketName The name of the bucket
     */
    public deleteBucketWithHttpInfo(bucketName: string, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteBucket(bucketName, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteBucketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific bucket.
     * Delete a bucket
     * @param bucketName The name of the bucket
     */
    public deleteBucket(bucketName: string, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteBucketWithHttpInfo(bucketName, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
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
    public listBucketsWithHttpInfo(bucket?: string, created?: Date, createdGte?: Date, createdLte?: Date, description?: string, fields?: string, lastEditor?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, workloadsAccess?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedBucketList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBuckets(bucket, created, createdGte, createdLte, description, fields, lastEditor, lastModified, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, status, workloadsAccess, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBucketsWithHttpInfo(rsp)));
            }));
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
    public listBuckets(bucket?: string, created?: Date, createdGte?: Date, createdLte?: Date, description?: string, fields?: string, lastEditor?: string, lastModified?: Date, lastModifiedGte?: Date, lastModifiedLte?: Date, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, status?: string, workloadsAccess?: string, _options?: ConfigurationOptions): Observable<PaginatedBucketList> {
        return this.listBucketsWithHttpInfo(bucket, created, createdGte, createdLte, description, fields, lastEditor, lastModified, lastModifiedGte, lastModifiedLte, name, ordering, page, pageSize, search, status, workloadsAccess, _options).pipe(map((apiResponse: HttpInfo<PaginatedBucketList>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param bucketName The name of the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveBucketWithHttpInfo(bucketName: string, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<BucketCreateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveBucket(bucketName, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveBucketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific bucket.
     * Retrieve a bucket
     * @param bucketName The name of the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveBucket(bucketName: string, fields?: string, _options?: ConfigurationOptions): Observable<BucketCreateResponse> {
        return this.retrieveBucketWithHttpInfo(bucketName, fields, _options).pipe(map((apiResponse: HttpInfo<BucketCreateResponse>) => apiResponse.data));
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param bucketName The name of the bucket
     * @param [patchedBucketRequest]
     */
    public updateBucketWithHttpInfo(bucketName: string, patchedBucketRequest?: PatchedBucketRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BucketCreateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateBucket(bucketName, patchedBucketRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateBucketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update bucket information (bucket name cannot be changed)
     * Update bucket info
     * @param bucketName The name of the bucket
     * @param [patchedBucketRequest]
     */
    public updateBucket(bucketName: string, patchedBucketRequest?: PatchedBucketRequest, _options?: ConfigurationOptions): Observable<BucketCreateResponse> {
        return this.updateBucketWithHttpInfo(bucketName, patchedBucketRequest, _options).pipe(map((apiResponse: HttpInfo<BucketCreateResponse>) => apiResponse.data));
    }

}

import { StorageObjectsApiRequestFactory, StorageObjectsApiResponseProcessor} from "../apis/StorageObjectsApi";
export class ObservableStorageObjectsApi {
    private requestFactory: StorageObjectsApiRequestFactory;
    private responseProcessor: StorageObjectsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: StorageObjectsApiRequestFactory,
        responseProcessor?: StorageObjectsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new StorageObjectsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new StorageObjectsApiResponseProcessor();
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param bucketName The name of the bucket
     * @param newObjectKey The key/path of the destination object within the bucket
     * @param objectKey The key/path of the source object within the bucket
     * @param [body]
     */
    public copyObjectKeyWithHttpInfo(bucketName: string, newObjectKey: string, objectKey: string, body?: any, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.copyObjectKey(bucketName, newObjectKey, objectKey, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.copyObjectKeyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Copy an object to a new key within the same bucket.
     * Copy object to new key
     * @param bucketName The name of the bucket
     * @param newObjectKey The key/path of the destination object within the bucket
     * @param objectKey The key/path of the source object within the bucket
     * @param [body]
     */
    public copyObjectKey(bucketName: string, newObjectKey: string, objectKey: string, body?: any, _options?: ConfigurationOptions): Observable<any> {
        return this.copyObjectKeyWithHttpInfo(bucketName, newObjectKey, objectKey, body, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public createObjectKeyWithHttpInfo(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: ConfigurationOptions): Observable<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createObjectKey(bucketName, objectKey, storageContentType, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createObjectKeyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new object key in the bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Create new object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public createObjectKey(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: ConfigurationOptions): Observable<SuccessObjectOperationAsync | SuccessObjectOperation> {
        return this.createObjectKeyWithHttpInfo(bucketName, objectKey, storageContentType, body, _options).pipe(map((apiResponse: HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>) => apiResponse.data));
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     */
    public deleteObjectKeyWithHttpInfo(bucketName: string, objectKey: string, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteObjectKey(bucketName, objectKey, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteObjectKeyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Upon a successful deletion request, the object will be permanently deleted after a 24-hour grace period.
     * Delete object key
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     */
    public deleteObjectKey(bucketName: string, objectKey: string, _options?: ConfigurationOptions): Observable<DeleteResponse> {
        return this.deleteObjectKeyWithHttpInfo(bucketName, objectKey, _options).pipe(map((apiResponse: HttpInfo<DeleteResponse>) => apiResponse.data));
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public downloadObjectWithHttpInfo(bucketName: string, objectKey: string, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<HttpFile>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.downloadObject(bucketName, objectKey, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.downloadObjectWithHttpInfo(rsp)));
            }));
    }

    /**
     * Download the object key from bucket.
     * Download object
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public downloadObject(bucketName: string, objectKey: string, fields?: string, _options?: ConfigurationOptions): Observable<HttpFile> {
        return this.downloadObjectWithHttpInfo(bucketName, objectKey, fields, _options).pipe(map((apiResponse: HttpInfo<HttpFile>) => apiResponse.data));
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
    public listObjectsWithHttpInfo(bucketName: string, allLevels?: boolean, continuationToken?: string, fields?: string, maxObjectCount?: number, prefix?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ResponseBucketObject>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listObjects(bucketName, allLevels, continuationToken, fields, maxObjectCount, prefix, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listObjectsWithHttpInfo(rsp)));
            }));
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
    public listObjects(bucketName: string, allLevels?: boolean, continuationToken?: string, fields?: string, maxObjectCount?: number, prefix?: string, _options?: ConfigurationOptions): Observable<ResponseBucketObject> {
        return this.listObjectsWithHttpInfo(bucketName, allLevels, continuationToken, fields, maxObjectCount, prefix, _options).pipe(map((apiResponse: HttpInfo<ResponseBucketObject>) => apiResponse.data));
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public updateObjectKeyWithHttpInfo(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: ConfigurationOptions): Observable<HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateObjectKey(bucketName, objectKey, storageContentType, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateObjectKeyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the object key from bucket. The object\'s Content-Type is defined by the Content-Type header. If this header is not included, the Content-Type will be automatically detected.
     * Update the object key.
     * @param bucketName The name of the bucket
     * @param objectKey The key/path of the object within the bucket
     * @param [storageContentType] The MIME type of the object being uploaded (Renamed from Content-Type to avoid SDK conflicts)
     * @param [body]
     */
    public updateObjectKey(bucketName: string, objectKey: string, storageContentType?: string, body?: HttpFile, _options?: ConfigurationOptions): Observable<SuccessObjectOperationAsync | SuccessObjectOperation> {
        return this.updateObjectKeyWithHttpInfo(bucketName, objectKey, storageContentType, body, _options).pipe(map((apiResponse: HttpInfo<SuccessObjectOperationAsync | SuccessObjectOperation>) => apiResponse.data));
    }

}

import { WAFsApiRequestFactory, WAFsApiResponseProcessor} from "../apis/WAFsApi";
export class ObservableWAFsApi {
    private requestFactory: WAFsApiRequestFactory;
    private responseProcessor: WAFsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: WAFsApiRequestFactory,
        responseProcessor?: WAFsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new WAFsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new WAFsApiResponseProcessor();
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param cloneWAFRequest
     */
    public cloneWafWithHttpInfo(wafId: number, cloneWAFRequest: CloneWAFRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cloneWaf(wafId, cloneWAFRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cloneWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new WAF by performing a deep copy of an existing WAF, including its Exceptions.
     * Clone a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param cloneWAFRequest
     */
    public cloneWaf(wafId: number, cloneWAFRequest: CloneWAFRequest, _options?: ConfigurationOptions): Observable<WAFResponse> {
        return this.cloneWafWithHttpInfo(wafId, cloneWAFRequest, _options).pipe(map((apiResponse: HttpInfo<WAFResponse>) => apiResponse.data));
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param wAFRequest
     */
    public createWafWithHttpInfo(wAFRequest: WAFRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createWaf(wAFRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new WAF for your account.
     * Create a Web Application Firewall (WAF)
     * @param wAFRequest
     */
    public createWaf(wAFRequest: WAFRequest, _options?: ConfigurationOptions): Observable<WAFResponse> {
        return this.createWafWithHttpInfo(wAFRequest, _options).pipe(map((apiResponse: HttpInfo<WAFResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafWithHttpInfo(wafId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteWaf(wafId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific WAF in your account.
     * Delete a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWaf(wafId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteWafWithHttpInfo(wafId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listWafsWithHttpInfo(fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedWAFList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listWafs(fields, id, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listWafsWithHttpInfo(rsp)));
            }));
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
    public listWafs(fields?: string, id?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedWAFList> {
        return this.listWafsWithHttpInfo(fields, id, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedWAFList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRequest]
     */
    public partialUpdateWafWithHttpInfo(wafId: number, patchedWAFRequest?: PatchedWAFRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateWaf(wafId, patchedWAFRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing WAF without affecting other fields.
     * Partially update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRequest]
     */
    public partialUpdateWaf(wafId: number, patchedWAFRequest?: PatchedWAFRequest, _options?: ConfigurationOptions): Observable<WAFResponse> {
        return this.partialUpdateWafWithHttpInfo(wafId, patchedWAFRequest, _options).pipe(map((apiResponse: HttpInfo<WAFResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafWithHttpInfo(wafId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<WAFResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveWaf(wafId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details from a specific WAF in your account.
     * Retrieve details from a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWaf(wafId: number, fields?: string, _options?: ConfigurationOptions): Observable<WAFResponse> {
        return this.retrieveWafWithHttpInfo(wafId, fields, _options).pipe(map((apiResponse: HttpInfo<WAFResponse>) => apiResponse.data));
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRequest
     */
    public updateWafWithHttpInfo(wafId: number, wAFRequest: WAFRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateWaf(wafId, wAFRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateWafWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing WAF. This replaces the entire WAF with the new data provided.
     * Update a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRequest
     */
    public updateWaf(wafId: number, wAFRequest: WAFRequest, _options?: ConfigurationOptions): Observable<WAFResponse> {
        return this.updateWafWithHttpInfo(wafId, wAFRequest, _options).pipe(map((apiResponse: HttpInfo<WAFResponse>) => apiResponse.data));
    }

}

import { WAFsExceptionsApiRequestFactory, WAFsExceptionsApiResponseProcessor} from "../apis/WAFsExceptionsApi";
export class ObservableWAFsExceptionsApi {
    private requestFactory: WAFsExceptionsApiRequestFactory;
    private responseProcessor: WAFsExceptionsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: WAFsExceptionsApiRequestFactory,
        responseProcessor?: WAFsExceptionsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new WAFsExceptionsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new WAFsExceptionsApiResponseProcessor();
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public createWafExceptionWithHttpInfo(wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createWafException(wafId, wAFRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createWafExceptionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Exception for a specific WAF in your account.
     * Create an Exception for a Web Application Firewall (WAF)
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public createWafException(wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: ConfigurationOptions): Observable<WAFRuleResponse> {
        return this.createWafExceptionWithHttpInfo(wafId, wAFRuleRequest, _options).pipe(map((apiResponse: HttpInfo<WAFRuleResponse>) => apiResponse.data));
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafExceptionWithHttpInfo(exceptionId: number, wafId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteWafException(exceptionId, wafId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteWafExceptionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Remove a specific Exception from a WAF in your account.
     * Delete an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     */
    public deleteWafException(exceptionId: number, wafId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteWafExceptionWithHttpInfo(exceptionId, wafId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listWafExceptionsWithHttpInfo(wafId: number, createdAtGte?: Date, createdAtLte?: Date, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, ordering?: string, page?: number, pageSize?: number, path?: string, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedWAFRuleList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listWafExceptions(wafId, createdAtGte, createdAtLte, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, ordering, page, pageSize, path, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listWafExceptionsWithHttpInfo(rsp)));
            }));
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
    public listWafExceptions(wafId: number, createdAtGte?: Date, createdAtLte?: Date, description?: string, fields?: string, id?: number, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, ordering?: string, page?: number, pageSize?: number, path?: string, search?: string, _options?: ConfigurationOptions): Observable<PaginatedWAFRuleList> {
        return this.listWafExceptionsWithHttpInfo(wafId, createdAtGte, createdAtLte, description, fields, id, lastEditor, lastModifiedGte, lastModifiedLte, ordering, page, pageSize, path, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedWAFRuleList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRuleRequest]
     */
    public partialUpdateWafExceptionWithHttpInfo(exceptionId: number, wafId: number, patchedWAFRuleRequest?: PatchedWAFRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateWafException(exceptionId, wafId, patchedWAFRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateWafExceptionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing exception for a WAF without affecting other fields.
     * Partially update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [patchedWAFRuleRequest]
     */
    public partialUpdateWafException(exceptionId: number, wafId: number, patchedWAFRuleRequest?: PatchedWAFRuleRequest, _options?: ConfigurationOptions): Observable<WAFRuleResponse> {
        return this.partialUpdateWafExceptionWithHttpInfo(exceptionId, wafId, patchedWAFRuleRequest, _options).pipe(map((apiResponse: HttpInfo<WAFRuleResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafExceptionWithHttpInfo(exceptionId: number, wafId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<WAFRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveWafException(exceptionId, wafId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveWafExceptionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Exception from a WAF in your account.
     * Retrieve details of an Exception from a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWafException(exceptionId: number, wafId: number, fields?: string, _options?: ConfigurationOptions): Observable<WAFRuleResponse> {
        return this.retrieveWafExceptionWithHttpInfo(exceptionId, wafId, fields, _options).pipe(map((apiResponse: HttpInfo<WAFRuleResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public updateWafExceptionWithHttpInfo(exceptionId: number, wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WAFRuleResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateWafException(exceptionId, wafId, wAFRuleRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateWafExceptionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Exception for a WAF. This replaces the entire rule with the new data provided.
     * Update an Exception for a Web Application Firewall (WAF)
     * @param exceptionId A unique integer value identifying the WAF exception.
     * @param wafId A unique integer value identifying the WAF.
     * @param wAFRuleRequest
     */
    public updateWafException(exceptionId: number, wafId: number, wAFRuleRequest: WAFRuleRequest, _options?: ConfigurationOptions): Observable<WAFRuleResponse> {
        return this.updateWafExceptionWithHttpInfo(exceptionId, wafId, wAFRuleRequest, _options).pipe(map((apiResponse: HttpInfo<WAFRuleResponse>) => apiResponse.data));
    }

}

import { WorkloadsApiRequestFactory, WorkloadsApiResponseProcessor} from "../apis/WorkloadsApi";
export class ObservableWorkloadsApi {
    private requestFactory: WorkloadsApiRequestFactory;
    private responseProcessor: WorkloadsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: WorkloadsApiRequestFactory,
        responseProcessor?: WorkloadsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new WorkloadsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new WorkloadsApiResponseProcessor();
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param domain The domain to check, under the Azion workload suffix.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public checkWorkloadDomainAvailabilityWithHttpInfo(domain: string, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadDomainAvailabilityResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkWorkloadDomainAvailability(domain, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkWorkloadDomainAvailabilityWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check whether a domain under the Azion workload suffix can be given to a new Workload, without creating anything.
     * Check the availability of a Workload domain
     * @param domain The domain to check, under the Azion workload suffix.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public checkWorkloadDomainAvailability(domain: string, fields?: string, _options?: ConfigurationOptions): Observable<WorkloadDomainAvailabilityResponse> {
        return this.checkWorkloadDomainAvailabilityWithHttpInfo(domain, fields, _options).pipe(map((apiResponse: HttpInfo<WorkloadDomainAvailabilityResponse>) => apiResponse.data));
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param workloadRequest
     */
    public createWorkloadWithHttpInfo(workloadRequest: WorkloadRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createWorkload(workloadRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createWorkloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new Workload in your account.
     * Create an Workload
     * @param workloadRequest
     */
    public createWorkload(workloadRequest: WorkloadRequest, _options?: ConfigurationOptions): Observable<WorkloadResponse> {
        return this.createWorkloadWithHttpInfo(workloadRequest, _options).pipe(map((apiResponse: HttpInfo<WorkloadResponse>) => apiResponse.data));
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param workloadId A unique integer value identifying the workload.
     */
    public deleteWorkloadWithHttpInfo(workloadId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DeleteAsyncResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteWorkload(workloadId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteWorkloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete a specific Workload in your account.
     * Delete an Workload
     * @param workloadId A unique integer value identifying the workload.
     */
    public deleteWorkload(workloadId: number, _options?: ConfigurationOptions): Observable<DeleteAsyncResponse> {
        return this.deleteWorkloadWithHttpInfo(workloadId, _options).pipe(map((apiResponse: HttpInfo<DeleteAsyncResponse>) => apiResponse.data));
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
    public listWorkloadsWithHttpInfo(active?: boolean, digitalCertificateId?: number, fields?: string, id?: number, infrastructure?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, mapName?: string, mtlsTrustedCaCertificateId?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<PaginatedWorkloadList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listWorkloads(active, digitalCertificateId, fields, id, infrastructure, lastEditor, lastModifiedGte, lastModifiedLte, mapName, mtlsTrustedCaCertificateId, name, ordering, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listWorkloadsWithHttpInfo(rsp)));
            }));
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
    public listWorkloads(active?: boolean, digitalCertificateId?: number, fields?: string, id?: number, infrastructure?: string, lastEditor?: string, lastModifiedGte?: Date, lastModifiedLte?: Date, mapName?: string, mtlsTrustedCaCertificateId?: number, name?: string, ordering?: string, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<PaginatedWorkloadList> {
        return this.listWorkloadsWithHttpInfo(active, digitalCertificateId, fields, id, infrastructure, lastEditor, lastModifiedGte, lastModifiedLte, mapName, mtlsTrustedCaCertificateId, name, ordering, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<PaginatedWorkloadList>) => apiResponse.data));
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [patchedWorkloadRequest]
     */
    public partialUpdateWorkloadWithHttpInfo(workloadId: number, patchedWorkloadRequest?: PatchedWorkloadRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.partialUpdateWorkload(workloadId, patchedWorkloadRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.partialUpdateWorkloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update one or more fields of an existing Workload without affecting other fields.
     * Partially update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [patchedWorkloadRequest]
     */
    public partialUpdateWorkload(workloadId: number, patchedWorkloadRequest?: PatchedWorkloadRequest, _options?: ConfigurationOptions): Observable<WorkloadResponse> {
        return this.partialUpdateWorkloadWithHttpInfo(workloadId, patchedWorkloadRequest, _options).pipe(map((apiResponse: HttpInfo<WorkloadResponse>) => apiResponse.data));
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWorkloadWithHttpInfo(workloadId: number, fields?: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retrieveWorkload(workloadId, fields, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retrieveWorkloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve details of a specific Workload in your account.
     * Retrieve details of an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param [fields] Comma-separated list of field names to include in the response. Nested fields can be accessed using dot notation.
     */
    public retrieveWorkload(workloadId: number, fields?: string, _options?: ConfigurationOptions): Observable<WorkloadResponse> {
        return this.retrieveWorkloadWithHttpInfo(workloadId, fields, _options).pipe(map((apiResponse: HttpInfo<WorkloadResponse>) => apiResponse.data));
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param workloadRequest
     */
    public updateWorkloadWithHttpInfo(workloadId: number, workloadRequest: WorkloadRequest, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateWorkload(workloadId, workloadRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateWorkloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update an existing Workload. This replaces the entire Workload with the new data provided.
     * Update an Workload
     * @param workloadId A unique integer value identifying the workload.
     * @param workloadRequest
     */
    public updateWorkload(workloadId: number, workloadRequest: WorkloadRequest, _options?: ConfigurationOptions): Observable<WorkloadResponse> {
        return this.updateWorkloadWithHttpInfo(workloadId, workloadRequest, _options).pipe(map((apiResponse: HttpInfo<WorkloadResponse>) => apiResponse.data));
    }

}
