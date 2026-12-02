---
title: Set up your sandbox
sidebar_label: Sandbox setup
description: Configure your developer account, application and client certificate before making your first sandbox request.
---

By the end of this guide you will have a sandbox application, a client certificate and a local configuration ready for a product quickstart.

:::tip[Using an AI coding assistant?]
Connect it to the Isabel API Hub documentation and it can guide you through this setup and your first sandbox call. [Install the MCP server](/fundamentals/integrate-with-ai).
:::

## Before you begin

- [Choose a product](/fundamentals/choose-a-product).
- Install cURL 7.76 or newer. These command examples use Bash or Zsh (macOS, Linux or WSL).
- Install Python 3 for examples that extract values from JSON responses.
- Keep certificate files, passphrases and OAuth secrets out of source control.

## 1. Create your application

1. [Create a Developer Portal account](https://developer.isabel.eu/sign-up) and save your two-factor recovery codes.
2. Create a **sandbox application** in your personal or team space.
3. Open the application and activate your chosen product.

![Developer Portal application product overview](/img/docs/application-overview-screenshot.png)

You can [create a team](/support/developer-portal#collaboration) to share access with other developers. A team is required for a live application.

## 2. Download a sandbox TLS certificate

In your application's **Credentials** tab, generate a sandbox TLS certificate. Save the certificate, private key and the passphrase you chose. The certificate authenticates your application and determines which environment it accesses.

![Generate a sandbox client certificate](/img/docs/new-certificate-screenshot-BQn6d3-Y.png)

TLS certificates establish the connection. Some production operations also require a separate signature certificate. See the [authentication overview](/fundamentals/authentication) before preparing a live integration.

## 3. Configure your local shell

Set paths to the files you downloaded. Enter your passphrase when prompted so that it stays out of your shell history:

```bash
export IBANITY_CERTIFICATE_PATH='./config/credentials/certificate.pem'
export IBANITY_KEY_PATH='./config/credentials/private_key.pem'
export IBANITY_API_BASE='https://api.ibanity.com'
printf 'Certificate passphrase: '
read -r -s IBANITY_PASSPHRASE
printf '\n'
export IBANITY_PASSPHRASE
```

The same API host serves sandbox and live applications. Use the matching certificate and OAuth credentials for every request. Authorization portals can have different URLs; see [environments](/fundamentals/authentication#environments).

Each quickstart uses these cURL options:

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/xs2a/financial-institutions"
```

This request requires XS2A to be active. For other products, run the request in that product's quickstart below. A successful request returns an HTTP success status and JSON. A TLS error occurs before an API response: check the certificate files, passphrase and environment using the [troubleshooting guide](/fundamentals/errors).

## 4. Run your product quickstart

| Product | First result |
| --- | --- |
| [XS2A](/xs2a/getting-started) | List sandbox banks and authorize access to an account |
| [Isabel Connect](/isabel-connect/getting-started) | Exchange sandbox OAuth credentials and list accounts |
| [Ponto Connect](/ponto-connect/getting-started) | Authorize a Ponto organization and list its accounts |
| [Checkr](/checkr/getting-started) | Obtain an access token and run a beneficiary check |
| [Kube KYC Consumer](/kube-kyc-consumer/getting-started) | Obtain an access token and retrieve a KYC dataset |
| [FI Interface](/fi-interface/getting-started) | Configure the PSP exchange and retrieve a test banking file |

## Prefer an SDK?

See the [Isabel client libraries](https://github.com/ibanity) for supported products and runtimes. The [Ruby client](https://github.com/ibanity/ibanity-ruby) handles mTLS and request signing; configure it without requiring Rails:

```bash
gem install ibanity
```

```ruby
require 'ibanity'

Ibanity.configure do |config|
  config.certificate = File.read(ENV.fetch('IBANITY_CERTIFICATE_PATH'))
  config.key = File.read(ENV.fetch('IBANITY_KEY_PATH'))
  config.key_passphrase = ENV.fetch('IBANITY_PASSPHRASE')
  config.api_host = 'api.ibanity.com'
end
```

Configure the product's OAuth credentials and, when required, its signature key separately. Follow the library's README for that product's supported configuration.
