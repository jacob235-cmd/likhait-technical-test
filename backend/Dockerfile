# syntax = docker/dockerfile:1

ARG RUBY_VERSION=3.3.7
FROM ruby:$RUBY_VERSION-slim

# Set working directory
WORKDIR /rails

# Install OS dependencies
RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y \
      build-essential \
      default-mysql-client \
      default-libmysqlclient-dev \
      git \
      nodejs \
      yarn \
      libyaml-dev \
      pkg-config \
      ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Install bundler
RUN gem install bundler

# Copy Gemfiles first (for caching)
COPY Gemfile Gemfile.lock ./

# Install gems into a **global location outside app mount**
RUN bundle config set --local path '/usr/local/bundle' && \
    bundle install --jobs 4 --retry 3

# Add gem executables to PATH
ENV PATH="/usr/local/bundle/bin:${PATH}"

# Copy the rest of the app
COPY . .

# Precompile bootsnap (optional, improves boot time)
RUN bundle exec bootsnap precompile --gemfile app/ lib/

# Expose Rails port
EXPOSE 3000

# Entrypoint (optional)
ENTRYPOINT ["/rails/bin/docker-entrypoint"]

# Default command
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0"]