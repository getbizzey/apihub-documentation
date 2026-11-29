---
title: "XS2A Getting Started"
sidebar_label: "Getting Started"
---

## Introduction

Before we start integrating XS2A, make sure that you have created a sandbox application in the [developer portal](https://developer.isabel.eu) and set up Isabel API Hub within your own application, as described in our [Fundamentals Getting Started](/fundamentals/getting-started) guide.

## In the Developer Portal

### Create Test Data in the Sandbox {#create-test-data}

You can create data in the sandbox in two ways: via the menus in the developer portal and directly via our sandbox API. The latter is useful if you need full control over what is created, as you can script the provisioning of your test data in our sandbox. For this guide, let’s create some data in the developer portal.

First, you need to create some fake financial institutions. Their names are not important; these will of course only be visible by you and your team, and only accessible for this specific sandbox application.

![Screenshot of Developer Portal Sandbox Financial Institutions](/img/docs/sandbox-financial-institutions-EBp-dw9l.png)

Now we need to add fake customers to those financial institutions. Just create a couple. You’ll need to specify a login and password for each. Although Isabel API Hub supports many forms of authentication to live financial institutions, for simplicity the login and password will work for all financial institutions in the sandbox.

![Screenshot of Developer Portal Financial Institution Users](/img/docs/financial-institution-users.png)

To create accounts and transactions for a financial institution user in the developer portal, we provide a “Seed” button. This will add accounts and auto-generated “lorem ipsum” transactions to the customer. Of course, should you need full control of your test data, you can use the sandbox API.

## In Your Application

### Initiate the Access Request {#access-request}

The first step is to add a link or a button to let your users begin the process of authorizing access to their accounts.

In your main view:

```ruby
<%= link_to "Add accounts", new_account_information_access_requests_path, class: "btn btn-default pull-right" %>
```

Now we need to create a controller and a `new` view to list all the available financial institutions.

```ruby
# /app/controllers/account_information_access_requests_controller.rb
class AccountInformationAccessRequestsController < ApplicationController
  def new
    @financial_institutions = Ibanity::Xs2a::FinancialInstitution.list
  end
end
```

```erb
/app/views/account_information_access_requests/new.html.erb
<form action="<%= account_information_access_requests_path %>" method="post">
  <fieldset>
    <legend>Add Accounts to Your Dashboard</legend>
    <div class="form-group">
      <label for="financialInstitution">Financial institution</label>
      <select class="form-control" name="financial_institution" required>
        <option value="">Select an item</option>
        <%= @financial_institutions.each do |financial_institution| %>
          <option value="<%= financial_institution.id %>">
            <%= financial_institution.name %>
          </option>
        <% end %>
      </select>
    </div>
    <div class="checkbox">
      <label>
        <input type="checkbox" name="consent" required>
        I give my consent to <strong>Fake TPP</strong> to access my accounts
        information through <strong><a href="https://apihub.isabel.eu">Ibanity</a></strong>
      </label>
    </div>
    <p class="text-muted">
      You will be redirected to your financial institution to authorize this request
    </p>
    <button type="submit" class="btn btn-success pull-right">
      Continue
    </button>
  </fieldset>
</form>
```

Let’s check that this part is working. Launch your app and make sure you see a dropdown list with the two financial institutions we created in the sandbox on the developer portal.

![Screenshot of Financial Institution dropdown](/img/docs/financial-institution-dropdown.png)

Now we need to initiate the access request and redirect the PSU (Payment Service User) to their financial institution. Small reminder: we are using a redirect model here, which is currently the standard model implemented by most financial institutions, but Isabel API Hub can support other models as well.

We will have to save an Isabel API Hub access token for the PSU. Therefore, we need to add an attribute to the `user` model. Let’s create a migration to handle this and migrate our database.

```bash
rails g migration add_ibanity_access_token_to_users ibanity_access_token:string
rake db:migrate
```

Now we can initiate the access token request and save the Isabel API Hub access token we receive. For that, we will need to write a `:create` action in our newly-created controller.

Our API needs to receive a consent reference, in case of dispute. We ask for this reference because to access your user’s financial institution information you need their explicit consent. For this tutorial, we will assume that there is a consent reference on your `user` model.

```ruby
def create
  # Create an Isabel API Hub access token for your user.
  current_user.ibanity_access_token = Ibanity::Xs2a::CustomerAccessToken.create(
    application_customer_reference: current_user.id.to_s
  ).token
  current_user.save
  # Get an account information access request and redirect to initiate SCA
  account_information_access_request =
    Ibanity::Xs2a::AccountInformationAccessRequest.create_for_financial_institution(
      financial_institution_id: params[:financial_institution],
      redirect_uri: account_information_access_request_confirmations_url,
      consent_reference: SecureRandom.uuid,
      customer_access_token: current_user.ibanity_access_token
    )
  redirect_to account_information_access_request.redirect_link
end
```

### Fetch the List of Authorized Accounts {#fetch-accounts}

We need to create a new route in our `config/routes.rb` file to make sure our application has a page to welcome our user after the authorization process.

```ruby
resource :account_information_access_request_confirmations, only: [:show], path: "account-information-access-request-confirmations"
```

Now let’s add a controller and a view for that new route, where we will show the list of accounts that were authorized by your user.

```ruby
# /app/controllers/account_information_access_request_confirmations_controller.rb
class AccountInformationAccessRequestConfirmationsController < ApplicationController
  def show
    flash[:success] = "You successfully granted us access to your accounts!"
    @accounts = Ibanity::Xs2a::Account.list(
      customer_access_token: current_user.ibanity_access_token
    )
  end
end
```

```erb
/app/views/account_information_access_request_confirmations/show.html.erb
<% @accounts.each do |account| %>
  <div class="account">
    <p><%= account.number %></p>
    <p><%= account.current_balance %> <%= account.currency %></p>
  </div>
<% end %>
```

Let’s try it out. Select a financial institution from the list in the dropdown and click on the checkbox to affirm your consent. You should then be redirected to our sandbox authorization portal, which simulates a real financial institution authorization screen.

You will have to use the credentials of one of the financial institution users you created in the developer portal. There is a simulated challenge with the default response “123456”. As long as you enter those 6 digits as your verification code, you’ll get through to the sandbox.

Of course, when a real-life customer connects to their real-life financial institution, these steps will be replaced by the financial institution-specific authorization steps (or another supported authentication model).

![Screenshot of Account Access Consent Page](/img/docs/account-access-consent.png)

At the end of the sandbox authorization process, you’ll be redirected back to your app and the page that we created with the list of authorized accounts.

![Screenshot of Successfully Accessed Accounts Page](/img/docs/accessed-accounts.png)

That’s it. You can now explore the [API documentation](/xs2a/api/xs-2-a) and start building the future of financial services!

Should you have any problems, do not hesitate to contact our [Service Desk](/support/service-desk).
