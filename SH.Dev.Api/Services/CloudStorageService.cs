using Amazon.S3;
using Amazon.S3.Model;
using Amazon.Runtime;

namespace SH.Dev.Api.Services
{
    public class CloudStorageService : IDisposable
    {
        private readonly AmazonS3Client _client;
        private readonly string _bucketName;

        public CloudStorageService(IConfiguration configuration)
        {
            var settings = configuration.GetSection("CloudStorage");

            _bucketName = settings["BucketName"]
                ?? throw new InvalidOperationException(
                    "Storage bucket is missing.");

            var credentials = new BasicAWSCredentials(
                settings["AccessKeyId"]
                    ?? throw new InvalidOperationException(
                        "Storage access key is missing."),
                settings["SecretAccessKey"]
                    ?? throw new InvalidOperationException(
                        "Storage secret key is missing.")
            );

            var config = new AmazonS3Config
            {
                ServiceURL = settings["Endpoint"],
                AuthenticationRegion = settings["Region"],
                ForcePathStyle = true,
                RequestChecksumCalculation =
                    RequestChecksumCalculation.WHEN_REQUIRED,
                ResponseChecksumValidation =
                    ResponseChecksumValidation.WHEN_REQUIRED
            };

            _client = new AmazonS3Client(credentials, config);
        }

        public async Task UploadAsync(
            Stream stream,
            string key,
            string contentType,
            CancellationToken cancellationToken = default)
        {
            var request = new PutObjectRequest
            {
                BucketName = _bucketName,
                Key = key,
                InputStream = stream,
                ContentType = contentType,
                AutoCloseStream = false,
                UseChunkEncoding = false
            };

            await _client.PutObjectAsync(
                request, cancellationToken);
        }

        public async Task<GetObjectResponse> GetFileAsync(
            string key,
            CancellationToken cancellationToken = default)
        {
            return await _client.GetObjectAsync(
                new GetObjectRequest
                {
                    BucketName = _bucketName,
                    Key = key
                },
                cancellationToken);
        }

        public void Dispose()
        {
            _client.Dispose();
        }
    }
}