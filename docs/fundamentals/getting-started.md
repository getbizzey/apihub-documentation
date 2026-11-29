---
title: "Getting Started"
sidebar_position: 1
---

To begin with Isabel API Hub, you need to create a developer account on our [developer portal](https://developer.isabel.eu). [Read more](/support/developer-portal) about the administration of your developer portal account.

Once signed in on the developer portal, create a sandbox application in your personal space. You can create a team later to share your sandbox and live applications with other developers. Click to view your newly created application. You should end up on the product overview tab for the application.

![Screenshot of Developer Portal Application Overview](/img/docs/application-overview-screenshot.png)

To continue, simply click to activate the product of your choice.

When you have an active product, you can now open the application credentials tab. Here you can generate certificates that will authenticate your application to the Isabel API Hub. Each certificate will grant access to all of the application’s activated products.

Isabel API Hub uses TLS with mutual authentication to secure server-to-server communication (refer to the [Security section](/fundamentals/security) for additional information). For your application to call our API, a valid certificate is needed. In sandbox mode, we generate one for you. You will be required to provide a passphrase for that sandbox certificate. Keep it safe somewhere, as you will need it to integrate with Isabel API Hub.

![Screenshot of Developer Portal Application New Certificate Form](/img/docs/new-certificate-screenshot-BQn6d3-Y.png)

You now need to set up your application.

Start by storing your certificate somewhere in your application so that it can be used to make requests to Isabel API Hub. In our example, we set some environment variables (using ‘dotenv’) with the passphrase and paths to the certificate and private key, but you are of course free to store that information however you prefer.

```bash
# /ibanity-environment-variables.env
IBANITY_CERTIFICATE_PATH=./config/credentials/certificate.pem
IBANITY_KEY_PATH=./config/credentials/private_key.pem
IBANITY_PASSPHRASE=yourawesomepassphrase
IBANITY_API_HOST=api.ibanity.com
```

Now is time to make a choice about how to access the API. You can either consume the API directly with a simple REST API client or use one of our available wrapper libraries. As this is a quickstart guide, we will choose the latter for faster results, using the [ruby gem](https://github.com/ibanity/ibanity-ruby). You can find all of our open-source libraries [here](https://github.com/ibanity/).

```bash
gem install ibanity
```

The last step is to configure the gem to initialize the Isabel API Hub library. You wll use these environment variables to do so:

```ruby
# /config/initializers/ibanity.rb
Ibanity.configure do |config|
  config.certificate    = File.read(
    File.join(Rails.root, ENV.fetch("IBANITY_CERTIFICATE_PATH"))
  )
  config.key            = File.read(File.join(Rails.root, ENV.fetch("IBANITY_KEY_PATH")))
  config.key_passphrase = ENV["IBANITY_PASSPHRASE"]
  config.api_host       = ENV.fetch("IBANITY_API_HOST")
end
```

Note that for some products, you may need to configure additional values. At this stage, you can also configure the [HTTP signature](/fundamentals/security#http-signature) (not mandatory for the sandbox), which is handled by our libraries and required for live applications for XS2A, Isabel Connect & Ponto Connect.

Now that Isabel API Hub is set up in our application, you can move to one of our product-specific getting started guides, where we integrate working features in the sandbox environment.

[](/xs2a/getting-started)

#### XS2A

Connect to any bank and access account information or initiate payment orders directly from users' bank accounts.

[](/isabel-connect/getting-started)

#### Isabel Connect

Enable Isabel users to aggregate their data and initiate payments across institutions.

[](/ponto-connect/getting-started)

#### Ponto Connect

Enable Ponto users to aggregate their data and initiate payments across institutions.

[](/checkr/getting-started)

#### Checkr

An API to check invoices, verify beneficiary account ownership and detect supplier withholding obligations, to help detect and prevent payment fraud
