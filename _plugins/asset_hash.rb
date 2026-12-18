# frozen_string_literal: true

# Exposes a content hash for the stylesheet so its cache-busting query string
# changes only when the file itself changes. Using site.time instead would mint
# a new URL on every build, forcing visitors to re-download unchanged CSS.
require "digest"

module Jekyll
  class AssetHashGenerator < Generator
    safe true
    priority :high

    HASHED_ASSETS = { "css_hash" => "assets/css/main.css" }.freeze

    def generate(site)
      HASHED_ASSETS.each do |key, relative_path|
        path = File.join(site.source, relative_path)
        site.config[key] =
          if File.file?(path)
            Digest::MD5.file(path).hexdigest[0, 10]
          else
            # Missing file: fall back to the build time so the URL still changes.
            Jekyll.logger.warn "AssetHash:", "#{relative_path} not found; falling back to build time"
            site.time.to_i.to_s
          end
      end
    end
  end
end
